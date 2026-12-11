function FormInput({ type, placeholder, register, error }) {
    return (
        <div className="form-input-group">
            <input
                type={type}
                placeholder={placeholder}
                {...register}
            />

            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}
        </div>
    );
}

export default FormInput;
