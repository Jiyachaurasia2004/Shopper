
const PDFDocument = require("pdfkit");
const Order = require("../models/Order");

exports.downloadInvoice = async (req, res) => {
  let doc;

  try {
    const orderId = req.params.orderId;

    const order = await Order.findById(orderId).populate(
      "userId",
      "name email"
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    // Check authorization
    if (
      !order.userId ||
      order.userId._id.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view this invoice"
      });
    }

    // FIX DATE
    const formattedDate = order.createdAt
      ? new Date(order.createdAt).toLocaleDateString("en-IN")
      : "N/A";

    // FIX TOTAL AMOUNT
    const totalAmount = Number(order.totalAmount || 0);

    const invoiceName = `invoice-${orderId}.pdf`;

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${invoiceName}"`
    );

    doc = new PDFDocument({ margin: 50 });

    // Handle PDF stream errors
    doc.on("error", (error) => {
      console.error("PDF Error:", error);

      if (!res.destroyed) {
        res.destroy(error);
      }
    });

    doc.pipe(res);

    // HEADER
    doc.fontSize(20)
      .font("Helvetica-Bold")
      .text("Invoice", { align: "center" });

    doc.moveDown();

    // ORDER DETAILS
    doc.fontSize(12).font("Helvetica");

    doc.text(`Order ID: ${order._id}`);
    doc.text(`Date: ${formattedDate}`);
    doc.text(`Payment ID: ${order.paymentId || "N/A"}`);
    doc.text(`Status: ${(order.status || "pending").toUpperCase()}`);

    doc.moveDown();

    // CUSTOMER DETAILS
    doc.font("Helvetica-Bold").text("Customer Details");
    doc.font("Helvetica");

    doc.text(`Customer Name: ${order.address?.name || "N/A"}`);
    doc.text(`Email: ${order.userId.email || "N/A"}`);
    doc.text(`Phone: ${order.address?.phone || "N/A"}`);

    doc.text(
      `Address: ${
        [
          order.address?.street,
          order.address?.city,
          order.address?.pincode
        ].filter(Boolean).join(", ") || "N/A"
      }`
    );

    doc.moveDown();

    // ITEMS TABLE HEADER
    doc.font("Helvetica-Bold");

    const tableY = doc.y;

    doc.text("Item", 50, tableY);
    doc.text("Qty", 350, tableY);
    doc.text("Price", 450, tableY);

    doc.moveTo(50, tableY + 20)
      .lineTo(550, tableY + 20)
      .stroke();

    doc.font("Helvetica");

    // ITEMS
    let yPos = tableY + 30;

    (order.items || []).forEach((item) => {
      doc.text(item.name || "N/A", 50, yPos, {
        width: 260
      });

      doc.text(String(item.quantity || 0), 350, yPos);

      doc.text(
        `Rs. ${Number(item.new_price || 0).toFixed(2)}`,
        450,
        yPos
      );

      yPos += 25;
    });

    // TOTAL AMOUNT
    yPos += 20;

    doc.moveTo(50, yPos)
      .lineTo(550, yPos)
      .stroke();

    yPos += 15;

    doc.font("Helvetica-Bold")
      .fontSize(14);

    doc.text(
      `Total Amount: Rs. ${totalAmount.toFixed(2)}`,
      50,
      yPos,
      {
        width: 500,
        align: "right"
      }
    );

    // FOOTER
    doc.moveDown(4);

    doc.fontSize(10)
      .font("Helvetica")
      .text("Thank you for shopping with us!", {
        align: "center"
      });

    // FINISH PDF
    doc.end();

  } catch (error) {
    console.error("Invoice Controller Error:", error);

    // Do not send JSON after PDF response has started
    if (!res.headersSent) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }

    if (!res.destroyed) {
      res.destroy(error);
    }
  }
};
