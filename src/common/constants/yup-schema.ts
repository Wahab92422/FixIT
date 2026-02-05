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

const registerCustomerSchema = Yup.object().shape({
  email: Yup.string()
    .required('Email is required.')
    .email('Invalid email format.')
    .matches(/^\S*$/, 'Email cannot contain spaces.'),
  fullName: Yup.string()
    .required('Full name is required.')
    .min(2, 'Full name must be at least 2 characters.'),
  phoneNumber: Yup.string()
    .required('Phone number is required.')
    .min(10, 'Enter a valid phone number.'),
  city: Yup.string().required('City is required.').min(2, 'Enter a valid city.'),
  area: Yup.string(),
  password: Yup.string()
    .required('Password is required.')
    .min(8, 'Password must be at least 8 characters.'),
  confirmPassword: Yup.string()
    .required('Confirm password is required.')
    .oneOf([Yup.ref('password')], 'Passwords must match.'),
});

const registerProviderSchema = Yup.object().shape({
  email: Yup.string()
    .required('Email is required.')
    .email('Invalid email format.')
    .matches(/^\S*$/, 'Email cannot contain spaces.'),
  fullName: Yup.string()
    .required('Full name is required.')
    .min(2, 'Full name must be at least 2 characters.'),
  phoneNumber: Yup.string()
    .required('Phone number is required.')
    .min(10, 'Enter a valid phone number.'),
  city: Yup.string().required('City is required.').min(2, 'Enter a valid city.'),
  area: Yup.string(),
  services: Yup.string()
    .required('Enter at least one service (e.g. Electrician, Plumber).')
    .min(2, 'Enter at least one service.'),
  experienceYears: Yup.number()
    .required('Experience is required.')
    .min(0, 'Must be 0 or more.')
    .max(70, 'Enter a valid number.'),
  password: Yup.string()
    .required('Password is required.')
    .min(8, 'Password must be at least 8 characters.'),
  confirmPassword: Yup.string()
    .required('Confirm password is required.')
    .oneOf([Yup.ref('password')], 'Passwords must match.'),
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
  registerCustomerSchema,
  registerProviderSchema,
  resetSchema,
  updateProfileSchema,
};
