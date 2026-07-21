export default function Snackbar({
  open,
  message,
  type = "success"
}) {

  if (!open) return null;


  const colors = {
    success: "#033E8C",
    error: "#F20505",
    warning: "#D97706"
  };


  return (
    <div
      className="
        fixed
        bottom-5
        right-5
        text-white
        px-6
        py-3
        rounded-xl
        shadow-lg
        z-50
        transition-all
      "
      style={{
        backgroundColor: colors[type]
      }}
    >
      {message}
    </div>
  );
}