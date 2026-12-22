import { useState } from "react";
import { Alert, Button, Form, Input } from "antd";
import { ArrowRight, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { adminLogin } from "../../service/api";
import { useAuth } from "../../context/authContext";

export default function SignInForm() {
  const [form] = Form.useForm();
  const { login, fcmToken } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const onFinish = async (values) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await adminLogin({
        ...values,
        fcmToken: fcmToken || "",
      });
      const token = response.data?.data?.token;

      if (!token) {
        setErrorMessage("Sign in failed. Please try again.");
        return;
      }

      login(token);
      form.resetFields();
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Unable to sign in. Check your connection and try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col justify-center px-1 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-25 px-3 py-1.5 text-xs font-medium text-brand-700">
            <ShieldCheck aria-hidden="true" size={15} />
            Secure administrator access
          </div>
          <h1 className="mb-2 text-3xl font-semibold tracking-tight text-gray-800 dark:text-white/90">
            Welcome back
          </h1>
          <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
            Sign in with your administrator account to manage the VSB
            marketplace.
          </p>
        </div>

        <Form
          form={form}
          layout="vertical"
          name="admin-sign-in"
          onFinish={onFinish}
          autoComplete="on"
          requiredMark={false}
          className="space-y-1"
        >
          {errorMessage && (
            <Form.Item>
              <Alert
                type="error"
                showIcon
                message={errorMessage}
                closable
                onClose={() => setErrorMessage("")}
              />
            </Form.Item>
          )}

          <Form.Item
            label={<span className="font-medium text-gray-700">Email address</span>}
            name="email"
            rules={[
              { required: true, message: "Please enter your email address." },
              { type: "email", message: "Enter a valid email address." },
            ]}
          >
            <Input
              type="email"
              autoComplete="username"
              placeholder="name@example.com"
              prefix={<Mail aria-hidden="true" size={17} className="text-gray-400" />}
              size="large"
            />
          </Form.Item>

          <Form.Item
            label={<span className="font-medium text-gray-700">Password</span>}
            name="password"
            rules={[{ required: true, message: "Please enter your password." }]}
          >
            <Input.Password
              autoComplete="current-password"
              placeholder="Enter your password"
              prefix={
                <LockKeyhole
                  aria-hidden="true"
                  size={17}
                  className="text-gray-400"
                />
              }
              size="large"
            />
          </Form.Item>

          <Form.Item className="!mb-4 !pt-2">
            <Button
              loading={isLoading}
              block
              type="primary"
              htmlType="submit"
              size="large"
              className="!h-12 !font-medium"
            >
              <span className="inline-flex items-center gap-2">
                Sign in
                {!isLoading && <ArrowRight aria-hidden="true" size={17} />}
              </span>
            </Button>
          </Form.Item>
        </Form>

        <p className="border-t border-gray-100 pt-5 text-center text-xs leading-5 text-gray-400 dark:border-gray-800">
          Authorized administrators only. Your session is protected.
        </p>
      </div>
    </div>
  );
}
