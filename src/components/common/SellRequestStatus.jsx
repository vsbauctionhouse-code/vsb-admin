import { useState } from "react";
import { Input, Modal, Tag, Tooltip } from "antd";
import { useDispatch } from "react-redux";
import { updateSellRequestStatus } from "../../feature/buyProduct/SellProductSlice";

const STATUS_COLOR = { Approved: "green", Rejected: "red" };

export const SellRequestTag = ({ requestStatus, adminMessage }) => (
  <Tooltip title={adminMessage}>
    <Tag color={STATUS_COLOR[requestStatus] || "gold"}>
      {requestStatus || "Pending"}
    </Tag>
  </Tooltip>
);

// request: { id, status, message }. Give it a key so each request starts fresh.
export const SellRequestStatusModal = ({ request, onClose, onUpdated }) => {
  const dispatch = useDispatch();
  const [message, setMessage] = useState(request.message || "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const isReject = request.status === "Rejected";

  const handleSave = async () => {
    const text = message.trim();
    if (isReject && !text) {
      setError("Please write why this request is rejected");
      return;
    }

    setSaving(true);
    const result = await dispatch(
      updateSellRequestStatus({
        id: request.id,
        status: request.status,
        message: text,
      }),
    );
    setSaving(false);

    if (updateSellRequestStatus.fulfilled.match(result)) {
      onClose();
      onUpdated();
    }
  };

  return (
    <Modal
      open
      title={isReject ? "Reject this Request" : "Approve this Request"}
      okText={isReject ? "Reject" : "Approve"}
      okButtonProps={{ danger: isReject }}
      confirmLoading={saving}
      onOk={handleSave}
      onCancel={onClose}
    >
      <p className="mb-2">
        Message to the user {isReject ? "(required)" : "(optional)"}
      </p>
      <Input.TextArea
        rows={4}
        maxLength={500}
        showCount
        value={message}
        status={error ? "error" : ""}
        placeholder="The user will see this message in My Sell"
        onChange={(e) => {
          setMessage(e.target.value);
          setError("");
        }}
      />
      {error && <small className="text-red-500">{error}</small>}
    </Modal>
  );
};
