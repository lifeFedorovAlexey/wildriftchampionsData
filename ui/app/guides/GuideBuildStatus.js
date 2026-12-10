import { createElement } from "react";

/**
 * @param {{ status?: string, className?: string, labelClassName?: string, valueClassName?: string }} props
 */
export default function GuideBuildStatus({ status, className, labelClassName, valueClassName }) {
  if (!status || status === "Не подтверждены") return null;

  return createElement(
    "div",
    { className },
    createElement("span", { className: labelClassName }, "Сборки"),
    createElement("strong", { className: valueClassName }, status),
  );
}
