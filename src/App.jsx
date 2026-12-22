import { BrowserRouter as Router, Routes, Route } from "react-router";

import { ScrollToTop } from "./components/common/ScrollToTop";
import "./app.css";
import RootRedirect from "./routes/RootReditect";

import { authRoute, routeCollection } from "./routes/routes";
import AppLayout from "./layout/AppLayout";
import PrivateRoute from "./routes/PrivateRoute";
import PublicRoute from "./routes/PublicRoute";
import { Suspense, useEffect } from "react";
import { Avatar, List, notification, Spin } from "antd";
import { useSocket } from "./utils/socket/useSocket";
import { useAuth } from "./context/authContext";
import {
  listenForMessages,
  requestNotificationPermission,
} from "./config/configFirebase";

export default function App() {
  const { getFcmToken } = useAuth();

  useSocket();

  useEffect(() => {
    const initializeFCM = async () => {
      const token = await requestNotificationPermission();

      if (token) {
        getFcmToken(token);
      }
    };

    initializeFCM();
  }, []);

  useEffect(() => {
    const unsubscribe = listenForMessages((payload) => {
      console.log("Foreground message:", payload);
      notification.open({
        placement: "topRight",
        message: (
          <List itemLayout="horizontal">
            <List.Item style={{ padding: 0 }}>
              <List.Item.Meta
                avatar={<Avatar src="/images/favicon.png" size={40} />}
                title={payload?.notification?.title}
                description={payload?.notification?.body}
              />
            </List.Item>
          </List>
        ),
      });
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <Suspense fallback={<Spin size="medium" fullscreen />}>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          {authRoute.map((route, index) => (
            <Route
              key={index}
              path={route.path}
              element={<PublicRoute>{route.element}</PublicRoute>}
            />
          ))}
          <Route
            element={
              <PrivateRoute>
                <AppLayout />
              </PrivateRoute>
            }
          >
            {routeCollection.map((route, index) =>
              route.children ? (
                <Route key={index} path={route.path} element={route.element}>
                  {route.children.map((child, i) => (
                    <Route key={i} path={child.path} element={child.element} />
                  ))}
                </Route>
              ) : (
                <Route key={index} path={route.path} element={route.element} />
              ),
            )}
          </Route>
        </Routes>
      </Router>
    </Suspense>
  );
}
