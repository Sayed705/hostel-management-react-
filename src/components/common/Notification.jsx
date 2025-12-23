import React from "react";
import { useTranslation } from "react-i18next";
import {
  FaCheckCircle,
  FaExclamationCircle,
  FaExclamationTriangle,
  FaInfoCircle,
  FaTimes,
} from "react-icons/fa";

const Notification = ({
  type = "info",
  title,
  message,
  onClose,
  autoClose = false,
  duration = 5000,
  className = "",
}) => {
  const { t } = useTranslation();

  React.useEffect(() => {
    if (autoClose && onClose) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [autoClose, duration, onClose]);

  const notificationConfig = {
    info: {
      icon: <FaInfoCircle className="w-5 h-5" />,
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      textColor: "text-blue-800",
      iconColor: "text-blue-500",
    },
    success: {
      icon: <FaCheckCircle className="w-5 h-5" />,
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      textColor: "text-green-800",
      iconColor: "text-green-500",
    },
    warning: {
      icon: <FaExclamationTriangle className="w-5 h-5" />,
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      textColor: "text-yellow-800",
      iconColor: "text-yellow-500",
    },
    error: {
      icon: <FaExclamationCircle className="w-5 h-5" />,
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      textColor: "text-red-800",
      iconColor: "text-red-500",
    },
  };

  const config = notificationConfig[type];

  return (
    <div
      className={`border rounded-lg p-4 ${config.bgColor} ${config.borderColor} ${config.textColor} ${className}`}
    >
      <div className="flex items-start">
        <div className={`flex ${config.iconColor}`}>{config.icon}</div>

        <div className="ml-3 flex-1">
          {title && <h3 className="font-medium">{title}</h3>}
          {message && <div className="mt-1 text-sm">{message}</div>}
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="ml-4 flex text-gray-400 hover:text-gray-500"
            aria-label={t("common.close")}
          >
            <FaTimes className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Notification;
