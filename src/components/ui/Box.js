export default function Box({ as: Tag = "section", color = "", width = "", className = "", children, ...rest }) {
  return (
    <Tag className={`box ${width} ${color} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}