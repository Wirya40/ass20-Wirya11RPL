"use client";

import { useState } from "react";
import { Layout, Menu, Breadcrumb } from "antd";
import type { MenuProps } from "antd";

const { Header, Content, Footer } = Layout;

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  // Handle menu navigation
  const handleMenuClick: MenuProps["onClick"] = (e) => {
    setCurrentPage(e.key);
  };

  // Page content
  const renderContent = () => {
    switch (currentPage) {
      case "profile":
        return (
          <>
            <Breadcrumb
              style={{ margin: "16px 0", fontSize: "16px", fontWeight: 500 }}
              items={[{ title: "Home" }, { title: "Profile" }]}
            />
            <div
              style={{
                background: "#fff",
                padding: 30,
                minHeight: 360,
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <h1 style={{ fontSize: "28px", marginBottom: 12 }}> Profile Page</h1>
              <p style={{ fontSize: "16px", lineHeight: 1.6 }}>
                Welcome to your profile. Here you can manage your personal
                information and settings.
              </p>
            </div>
          </>
        );
      default:
        return (
          <>
            <Breadcrumb
              style={{ margin: "16px 0", fontSize: "16px", fontWeight: 500 }}
              items={[{ title: "Home" }]}
            />
            <div
              style={{
                background: "#fff",
                padding: 30,
                minHeight: 360,
                borderRadius: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <h1 style={{ fontSize: "28px", marginBottom: 12 }}> Home Page</h1>
              <p style={{ fontSize: "16px", lineHeight: 1.6 }}>
                Welcome! Use the menu above to explore the site.
              </p>
            </div>
          </>
        );
    }
  };

  return (
    <Layout className="layout" style={{ minHeight: "100vh" }}>
      <Header
        style={{
          background: "linear-gradient(90deg, #1890ff, #73d13d)",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            color: "#fff",
            fontSize: "20px",
            fontWeight: "bold",
            marginRight: "30px",
          }}
        >
           MyCompany
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[currentPage]}
          onClick={handleMenuClick}
          items={[
            { key: "home", label: "Home" },
            { key: "profile", label: "Profile" },
          ]}
          style={{
            background: "transparent",
            fontSize: "16px",
            fontWeight: 500,
            flex: 1,
          }}
        />
      </Header>

      <Content style={{ padding: "0 50px", background: "#f5f7fa" }}>
        {renderContent()}
      </Content>

      <Footer style={{ textAlign: "center", background: "#001529", color: "#fff" }}>
        © {new Date().getFullYear()} MyCompany | Built with Ant Design & Next.js
      </Footer>
    </Layout>
  );
}
