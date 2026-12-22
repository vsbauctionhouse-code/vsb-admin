import { Button } from "antd";
import { Link } from "react-router";
import PageBreadcrumb from "../components/common/PageBreadCrumb";

const NotFound = () => (
  <section>
    <PageBreadcrumb pageTitle="Page Not Found" />
    <div className="page_content flex min-h-80 flex-col items-center justify-center gap-3 text-center">
      <h1 className="text-6xl font-bold text-gray-800">404</h1>
      <p className="text-gray-600">The page you are looking for does not exist.</p>
      <Button type="primary">
        <Link to="/dashboard">Back to dashboard</Link>
      </Button>
    </div>
  </section>
);

export default NotFound;
