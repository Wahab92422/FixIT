import * as Yup from 'yup';

const loginSchema = Yup.object().shape({
  username: Yup.string()
    .required('Username is required.')
    .matches(/^\S*$/, 'Username cannot contain spaces.'),
  password: Yup.string()
    .required('Password is required.')
    .matches(/^\S*$/, 'Password cannot contain spaces.'),
});

const registerSchema = Yup.object().shape({
  username: Yup.string()
    .required('Username is required.')
    .matches(/^\S*$/, 'Username cannot contain spaces.'),
  email: Yup.string()
    .required('Email is required.')
    .email('Invalid email format.')
    .matches(/^\S*$/, 'Email cannot contain spaces.'),
  fullName: Yup.string()
    .required('Full Name is required.')
    .matches(/^[A-Za-z.]+(?: [A-Za-z.]+)*$/, 'Enter a valid full name.'),
  password: Yup.string()
    .required('Password is required.')
    .matches(/^\S*$/, 'Password cannot contain spaces.')
    .min(8, 'Password must be at least 8 characters.'),
});

const updateProfileSchema = Yup.object().shape({
  email: Yup.string()
    .required('Email is required.')
    .matches(/^\S*$/, 'Email cannot contain spaces.')
    .matches(
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      'Invalid email format. Must include a valid domain like ".com".',
    )
    .email('Invalid email format.'),
  fullName: Yup.string()
    .required('Full Name is required.')
    .matches(/^[A-Za-z.]+(?: [A-Za-z.]+)*$/, 'Enter a valid full name.'),
});

const forgotPasswordSchema = Yup.object().shape({
  email: Yup.string()
    .required('Email is required.')
    .matches(/^\S*$/, 'Email cannot contain spaces.')
    .matches(
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      'Invalid email format. Must include a valid domain like ".com".',
    )
    .email('Invalid email format.'),
});

const resetSchema = Yup.object().shape({
  newPassword: Yup.string()
    .required('Password is required.')
    .matches(/^\S*$/, 'Password cannot contain spaces.')
    .min(8, 'Password must be at least 8 characters.')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/,
      'Password must include at least one uppercase letter, one lowercase letter, one number, and one special character.',
    ),
  confirmPassword: Yup.string()
    .required('Confirm Password is required.')
    .oneOf([Yup.ref('newPassword')], 'Confirm Password must match.')
    .matches(/^\S*$/, 'Confirm Password cannot contain spaces.'),
});

const changePasswordSchema = Yup.object().shape({
  currentPassword: Yup.string()
    .required('Current Password is required.')
    .matches(/^\S*$/, 'Current Password cannot contain spaces.'),
  newPassword: Yup.string()
    .required('Password is required.')
    .matches(/^\S*$/, 'Password cannot contain spaces.')
    .min(8, 'Password must be at least 8 characters.')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/,
      'Password must include at least one uppercase letter, one lowercase letter, one number, and one special character.',
    ),
  confirmPassword: Yup.string()
    .required('Confirm Password is required.')
    .oneOf([Yup.ref('newPassword')], 'Confirm Password must match.')
    .matches(/^\S*$/, 'Confirm Password cannot contain spaces.'),
});

export {
  changePasswordSchema,
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetSchema,
  updateProfileSchema,
};
