import React, { forwardRef } from "react";
import styles from "./Input.module.scss";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, ...props }, ref) => (
    <div className={styles.inputWrapper}>
        {label && <label>{label}</label>}
        <input ref={ref} {...props} />
        {error && <span className={styles.error}>{error}</span>}
    </div>
));

// اضافه کردن displayName
Input.displayName = "Input";

export default Input;


// import React, { forwardRef } from "react";
// import styles from "./Input.module.scss";
//
// interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
//     label?: string;
//     error?: string;
// }
//
// const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, ...props }, ref) => (
//     <div className={styles.inputWrapper}>
//         {label && <label>{label}</label>}
//         <input ref={ref} {...props} />
//         {error && <span className={styles.error}>{error}</span>}
//     </div>
// ));
//
// export default Input;

