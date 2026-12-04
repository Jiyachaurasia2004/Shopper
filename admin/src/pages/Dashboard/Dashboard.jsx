
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';

import {
    IndianRupee,
    ShoppingBag,
    Users,
    Package,
    TrendingUp,
    ArrowUpRight,
    BarChart3
} from 'lucide-react';

import './Dashboard.css';

const Dashboard = () => {

    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalOrders: 0,
        totalUsers: 0,
        totalProducts: 0,
        totalRevenue: 0
    });

    const [dailyData, setDailyData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('auth-token');

                const response = await axios.get(
                    'https://shopper-backend-37ge.onrender.com/api/admin/stats',
                    {
                        headers: { 'auth-token': token }
                    }
                );

                if (response.data.success) {
                    setStats(response.data.stats);
                    setDailyData(response.data.dailyOrders);
                }

            } catch (error) {

                console.error("Error fetching stats:", error);

                if (
                    error.response?.status === 401 ||
                    error.response?.status === 403
                ) {
                    localStorage.removeItem('auth-token');
                    navigate('/admin-login');
                }

            } finally {
                setLoading(false);
            }
        };

        fetchStats();

    }, [navigate]);

    if (loading) {
        return (
            <div className="dashboard-loading">
                <div className="dashboard-spinner"></div>
                <p>Loading Dashboard...</p>
            </div>
        );
    }

    const statCards = [
        {
            title: 'Total Revenue',
            value: `₹${Number(stats.totalRevenue || 0).toLocaleString('en-IN')}`,
            icon: IndianRupee,
            className: 'revenue',
            description: 'Total sales revenue'
        },
        {
            title: 'Total Orders',
            value: stats.totalOrders,
            icon: ShoppingBag,
            className: 'orders',
            description: 'Orders received'
        },
        {
            title: 'Total Customers',
            value: stats.totalUsers,
            icon: Users,
            className: 'users',
            description: 'Registered customers'
        },
        {
            title: 'Total Products',
            value: stats.totalProducts,
            icon: Package,
            className: 'products',
            description: 'Available products'
        }
    ];

    return (

        <div className="dashboard-container">

            {/* HEADER */}

            <div className="dashboard-header">

                <div>
                    <span className="dashboard-tag">
                        <TrendingUp size={15} />
                        ADMIN OVERVIEW
                    </span>

                    <h1>Dashboard Overview</h1>

                    <p>
                        Welcome back! Here's what's happening with your store.
                    </p>
                </div>

                <div className="dashboard-header-icon">
                    <BarChart3 size={30} />
                </div>

            </div>


            {/* STATISTICS */}

            <div className="stats-grid">

                {statCards.map((card, index) => {

                    const Icon = card.icon;

                    return (
                        <div
                            className={`stat-card ${card.className}`}
                            key={card.title}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >

                            <div className="stat-top">

                                <div className="stat-icon">
                                    <Icon size={25} />
                                </div>

                                <span className="stat-arrow">
                                    <ArrowUpRight size={19} />
                                </span>

                            </div>

                            <div className="stat-info">

                                <h3>{card.title}</h3>

                                <p>{card.value}</p>

                                <span className="stat-description">
                                    {card.description}
                                </span>

                            </div>

                        </div>
                    );

                })}

            </div>


            {/* SALES CHART */}

            <div className="charts-section">

                <div className="chart-container">

                    <div className="chart-header">

                        <div>
                            <span className="chart-subtitle">
                                PERFORMANCE ANALYTICS
                            </span>

                            <h3>Sales Overview</h3>

                            <p>Revenue performance over the last 7 days</p>
                        </div>

                        <div className="chart-icon">
                            <TrendingUp size={23} />
                        </div>

                    </div>


                    <div className="chart-legend">

                        <span className="legend-item">
                            <span className="dot revenue-dot"></span>
                            Revenue
                        </span>

                    </div>


                    <div className="chart-area">

                        <ResponsiveContainer width="100%" height="100%">

                            <AreaChart
                                data={dailyData}
                                margin={{
                                    top: 15,
                                    right: 15,
                                    left: 0,
                                    bottom: 5
                                }}
                            >

                                <defs>

                                    <linearGradient
                                        id="colorRev"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="5%"
                                            stopColor="#ff4141"
                                            stopOpacity={0.3}
                                        />

                                        <stop
                                            offset="95%"
                                            stopColor="#ff4141"
                                            stopOpacity={0.02}
                                        />

                                    </linearGradient>

                                </defs>

                                <CartesianGrid
                                    strokeDasharray="4 4"
                                    vertical={false}
                                    stroke="#eeeeee"
                                />

                                <XAxis
                                    dataKey="_id"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#888', fontSize: 12 }}
                                    dy={10}
                                />

                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#888', fontSize: 12 }}
                                    tickFormatter={(value) =>
                                        `₹${Number(value).toLocaleString('en-IN')}`
                                    }
                                />

                                <Tooltip
                                    formatter={(value) => [
                                        `₹${Number(value).toLocaleString('en-IN')}`,
                                        'Revenue'
                                    ]}
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: 'none',
                                        boxShadow: '0 5px 25px rgba(0,0,0,0.10)',
                                        padding: '12px'
                                    }}
                                />

                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#ff4141"
                                    strokeWidth={3}
                                    fill="url(#colorRev)"
                                    activeDot={{
                                        r: 6,
                                        stroke: '#fff',
                                        strokeWidth: 3
                                    }}
                                />

                            </AreaChart>

                        </ResponsiveContainer>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Dashboard;
