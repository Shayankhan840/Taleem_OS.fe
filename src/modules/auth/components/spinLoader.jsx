const SpinLoader = ({ size = 40, color = '#3b82f6', thickness = 4, className = '' }) => {
  const loaderStyle = {
    width: `${size}px`,
    height: `${size}px`,
    borderWidth: `${thickness}px`,
    borderColor: `${color}33`,
    borderTopColor: color,
    borderRightColor: color,
    borderBottomColor: `${color}66`,
    boxSizing: 'border-box',
  };

  return (
    <div
      className={[
        'inline-block animate-spin rounded-full border-solid border-transparent',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={loaderStyle}
      aria-label="Loading"
      role="status"
    />
  );
};

export default SpinLoader;
