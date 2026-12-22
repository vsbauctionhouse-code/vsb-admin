import { Modal } from "antd";

const ConfirmModal = ({ title, content, onConfirm, okText = "Yes", cancelText = "Cancel" }) => {
  Modal.confirm({
    title: title || "Are you sure?",
    content: content || "This action cannot be undone.",
    okText,
    cancelText,
    onOk() {
      onConfirm();
    },
  });
};

export default ConfirmModal;