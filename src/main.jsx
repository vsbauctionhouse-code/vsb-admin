import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AppWrapper } from "./components/common/PageMeta.jsx";
import { ConfigProvider } from "antd";
import { AuthProvider } from "./context/authContext.jsx";
import { setAxiosInterceptors } from "./service/axiosInterceptors.jsx";
import store from "./store/store.jsx";
import { Provider } from "react-redux";

setAxiosInterceptors();

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <ConfigProvider
      componentSize="large"
      theme={{
        token: {
          colorPrimary: "#040404",
        },
      }}
    >
      <Provider store={store}>
        <AppWrapper>
          <App />
        </AppWrapper>
      </Provider>
    </ConfigProvider>
  </AuthProvider>,
);
