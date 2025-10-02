const Button = ([children, ...props]) => (
    <Button {...props} className="btn btn-primary">{children}</Button>
);

export default Button;