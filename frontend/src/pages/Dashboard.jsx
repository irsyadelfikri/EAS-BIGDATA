import { useEffect, useState } from "react";
import api from "../services/api";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import SummaryCard from "../components/SummaryCard";
import BarChartCard from "../components/BarChartCard";
import PieChartCard from "../components/PieChartCard";

import { 
  FiShoppingBag, 
  FiUsers, 
  FiPackage, 
  FiDollarSign,
  FiTrendingUp,
  FiClock,
  FiAward 
} from "react-icons/fi";

import "../styles/dashboard.css";

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState("monthly");
  const [monthlySales, setMonthlySales] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [topCategories, setTopCategories] = useState([]);
  const [topCities, setTopCities] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [memberLevels, setMemberLevels] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, [timeframe]);

  const loadDashboard = async () => {
  setLoading(true);

  try {

    const [
      dashboardRes,
      monthlyRes,
      productsRes,
      categoriesRes,
      citiesRes,
      paymentRes,
      memberRes,
    ] = await Promise.all([
      api.get("/analytics/dashboard"),
      api.get("/analytics/monthly-sales"),
      api.get("/analytics/top-products"),
      api.get("/analytics/top-categories"),
      api.get("/analytics/top-cities"),
      api.get("/analytics/payment-methods"),
      api.get("/analytics/member-levels"),
    ]);

    setDashboard(dashboardRes.data.data);
    setMonthlySales(monthlyRes.data.data);
    setTopProducts(productsRes.data.data);
    setTopCategories(categoriesRes.data.data);
    setTopCities(citiesRes.data.data);
    setPaymentMethods(paymentRes.data.data);
    setMemberLevels(memberRes.data.data);


        // DEBUG
    console.log("Dashboard:", dashboardRes.data.data);
    console.log("Monthly:", monthlyRes.data.data);
    console.log("Products:", productsRes.data.data);
    console.log("Categories:", categoriesRes.data.data);
    console.log("Cities:", citiesRes.data.data);
    console.log("Payment:", paymentRes.data.data);
    console.log("Member:", memberRes.data.data);
  } catch (err) {

    console.error(err);

  } finally {

    setLoading(false);

  }
};

  const formatRupiah = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const monthlyChart = monthlySales.map(item => ({
  month: [
    "",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des"
  ][item._id.month],

  revenue: item.revenue,

  totalOrders: item.totalOrders,
}));

const categoryChart = topCategories.map(item => ({
  category: item._id,
  revenue: item.revenue,
  totalSold: item.totalSold,
}));

const cityChart = topCities.map(item => ({
  city: item._id,
  totalOrders: item.totalOrders,
  revenue: item.revenue,
}));

const paymentChart = paymentMethods.map(item => ({
  method: item._id,
  totalOrders: item.totalOrders,
  revenue: item.revenue,
}));

const memberChart = memberLevels.map(item => ({
  level: item._id,
  totalOrders: item.totalOrders,
  revenue: item.revenue,
}));

const productChart = topProducts.map(item => ({
  product: item._id,
  totalSold: item.totalSold,
  revenue: item.revenue,
}));

  if (loading) {
    return (
      <Container className="mt-5">
        <div className="dashboard-skeleton">
          <div className="skeleton-title"></div>
          <Row>
            {[1, 2, 3, 4].map((i) => (
              <Col md={3} key={i}>
                <div className="skeleton-card"></div>
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    );
  }

  if (!dashboard) {
    return (
      <Container className="mt-5 text-center">
        <div className="error-state">
          <h3>⚠️ Failed to load dashboard</h3>
          <button className="btn btn-primary" onClick={() => loadDashboard()}>
            Retry
          </button>
        </div>
      </Container>
    );
  }

  const summaryCards = [
    {
      title: "Total Orders",
      value: dashboard.totalOrders?.toLocaleString() || "0",
      icon: FiShoppingBag,
      color: "#4F46E5",
      bgColor: "#EEF2FF",
      trend: "+12.5%",
      trendUp: true,
    },
    {
      title: "Active Customers",
      value: dashboard.totalCustomers?.toLocaleString() || "0",
      icon: FiUsers,
      color: "#059669",
      bgColor: "#ECFDF5",
      trend: "+8.3%",
      trendUp: true,
    },
    {
      title: "Products Sold",
      value: dashboard.totalProducts?.toLocaleString() || "0",
      icon: FiPackage,
      color: "#D97706",
      bgColor: "#FFFBEB",
      trend: "-2.1%",
      trendUp: false,
    },
    {
      title: "Total Revenue",
      value: formatRupiah(dashboard.totalRevenue || 0),
      icon: FiDollarSign,
      color: "#DC2626",
      bgColor: "#FEF2F2",
      trend: "+23.7%",
      trendUp: true,
    },
  ];

  return (
    <div className="dashboard-page">
      <Container fluid className="px-4 py-4">
        {/* Header */}
        <div className="dashboard-header mb-4">
          <div className="header-left">
            <h1 className="dashboard-title">
              <span className="brand-icon">🛒</span> 
              BIGCART ANALYTICS
            </h1>
            <p className="dashboard-subtitle">
              Real-time e-commerce performance dashboard
            </p>
          </div>
          
          <div className="header-right">
            <div className="timeframe-selector">
              {["daily", "weekly", "monthly"].map((period) => (
                <button
                  key={period}
                  className={`timeframe-btn ${timeframe === period ? "active" : ""}`}
                  onClick={() => setTimeframe(period)}
                >
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </button>
              ))}
            </div>
            <button className="btn-refresh" onClick={() => loadDashboard()}>
              <FiClock size={18} />
              Refresh
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <Row className="g-4 mb-4">
          {summaryCards.map((card, index) => (
            <Col key={index} xl={3} lg={6} md={6} sm={12}>
              <SummaryCard
                title={card.title}
                value={card.value}
                icon={card.icon}
                color={card.color}
                bgColor={card.bgColor}
                trend={card.trend}
                trendUp={card.trendUp}
              />
            </Col>
          ))}
        </Row>

        {/* Charts Row */}
        <Row className="g-4">
          <Col lg={8}>
            <BarChartCard
    title="Monthly Revenue"
    data={monthlyChart}
    dataKey="month"
    valueKey="revenue"
    color="#4F46E5"
        />
          </Col>
          <Col lg={4}>
            <PieChartCard
    title="Revenue by Category"
    data={categoryChart}
    dataKey="revenue"
    nameKey="category"
/>
          </Col>
          <Col lg={8}>
    <BarChartCard
      title="Top 10 Products"
      data={productChart}
      dataKey="product"
      valueKey="totalSold"
      color="#10B981"
    />
  </Col>
          <Col lg={6}>
    <BarChartCard
      title="Top Cities"
      data={cityChart}
      dataKey="city"
      valueKey="totalOrders"
      color="#F59E0B"
      showLegend={false}
    />
  </Col>
          <Col lg={6}>
    <PieChartCard
      title="Payment Methods"
      data={paymentChart}
      dataKey="totalOrders"
      nameKey="method"
    />
  </Col>

  <Col lg={6}>
    <PieChartCard
      title="Member Levels"
      data={memberChart}
      dataKey="totalOrders"
      nameKey="level"
    />
  </Col>

        </Row>
      </Container>
    </div>
  );
}

export default Dashboard;