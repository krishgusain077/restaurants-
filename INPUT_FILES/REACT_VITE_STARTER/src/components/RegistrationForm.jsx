import { useRef, useState } from 'react';
import styles from './RegistrationForm.module.css';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  date: '',
  guests: '2',
  dietaryNotes: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_DIETARY_LENGTH = 300;

function getTodayLocalDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function validateField(name, value, todayDate) {
  if (name === 'fullName') {
    if (value.trim().length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    return '';
  }

  if (name === 'email') {
    if (!EMAIL_PATTERN.test(value.trim())) {
      return 'Please enter a valid email address.';
    }
    return '';
  }

  if (name === 'date') {
    if (!value) {
      return 'Please select a preferred date.';
    }
    if (value < todayDate) {
      return 'Preferred date must be today or later.';
    }
    return '';
  }

  if (name === 'guests') {
    const trimmed = String(value).trim();
    const parsed = Number(trimmed);
    if (
      !trimmed ||
      !Number.isInteger(parsed) ||
      parsed < 1 ||
      parsed > 8
    ) {
      return 'Please enter a whole number of guests from 1 to 8.';
    }
    return '';
  }

  if (name === 'dietaryNotes') {
    if (value.length > MAX_DIETARY_LENGTH) {
      return `Dietary notes must be ${MAX_DIETARY_LENGTH} characters or fewer.`;
    }
    return '';
  }

  return '';
}

function validateAll(values, todayDate) {
  const nextErrors = {};
  const fieldOrder = ['fullName', 'email', 'date', 'guests', 'dietaryNotes'];

  fieldOrder.forEach((field) => {
    const message = validateField(field, values[field], todayDate);
    if (message) {
      nextErrors[field] = message;
    }
  });

  return nextErrors;
}

export default function RegistrationForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const todayDate = getTodayLocalDate();

  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const dateRef = useRef(null);
  const guestsRef = useRef(null);
  const dietaryNotesRef = useRef(null);

  const fieldRefs = {
    fullName: fullNameRef,
    email: emailRef,
    date: dateRef,
    guests: guestsRef,
    dietaryNotes: dietaryNotesRef,
  };

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (isConfirmed) {
      setIsConfirmed(false);
    }

    if (hasSubmitted) {
      const errorMessage = validateField(name, value, todayDate);
      setErrors((prev) => {
        const next = { ...prev };
        if (errorMessage) {
          next[name] = errorMessage;
        } else {
          delete next[name];
        }
        return next;
      });
    }
  }

  function handleBlur(event) {
    if (!hasSubmitted) {
      return;
    }
    const { name, value } = event.target;
    const errorMessage = validateField(name, value, todayDate);
    setErrors((prev) => {
      const next = { ...prev };
      if (errorMessage) {
        next[name] = errorMessage;
      } else {
        delete next[name];
      }
      return next;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setHasSubmitted(true);

    const nextErrors = validateAll(values, todayDate);
    setErrors(nextErrors);

    const firstInvalidKey = [
      'fullName',
      'email',
      'date',
      'guests',
      'dietaryNotes',
    ].find((key) => Boolean(nextErrors[key]));

    if (firstInvalidKey) {
      setIsConfirmed(false);
      fieldRefs[firstInvalidKey]?.current?.focus();
      return;
    }

    setIsConfirmed(true);
    setValues(INITIAL_VALUES);
    setErrors({});
    setHasSubmitted(false);
  }

  return (
    <section
      id="registration"
      className={styles.registration}
      aria-labelledby="registration-heading"
    >
      <div className={styles.registration__inner}>
        <div className={styles.registration__intro}>
          <p className={styles.registration__eyebrow}>A SEAT AT OUR TABLE</p>
          <h2 id="registration-heading" className={styles.registration__title}>
            Reserve a tasting
          </h2>
          <p className={styles.registration__lead}>
            Share a few details and we’ll prepare a warm welcome.
          </p>
        </div>

        <div className={styles.registration__card}>
          <form
            className={styles.registration__form}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className={styles.registration__field}>
              <label htmlFor="fullName" className={styles.registration__label}>
                Full name
              </label>
              <input
                ref={fullNameRef}
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                value={values.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? 'fullName-error' : undefined
                }
                className={`${styles.registration__input} ${
                  errors.fullName ? styles['registration__input--error'] : ''
                }`}
                required
              />
              {errors.fullName && (
                <p
                  id="fullName-error"
                  className={styles.registration__error}
                  role="alert"
                >
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className={styles.registration__field}>
              <label htmlFor="email" className={styles.registration__label}>
                Email address
              </label>
              <input
                ref={emailRef}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`${styles.registration__input} ${
                  errors.email ? styles['registration__input--error'] : ''
                }`}
                required
              />
              {errors.email && (
                <p
                  id="email-error"
                  className={styles.registration__error}
                  role="alert"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div className={styles.registration__row}>
              <div className={styles.registration__field}>
                <label htmlFor="date" className={styles.registration__label}>
                  Preferred date
                </label>
                <input
                  ref={dateRef}
                  id="date"
                  name="date"
                  type="date"
                  min={todayDate}
                  value={values.date}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? 'date-error' : undefined}
                  className={`${styles.registration__input} ${
                    errors.date ? styles['registration__input--error'] : ''
                  }`}
                  required
                />
                {errors.date && (
                  <p
                    id="date-error"
                    className={styles.registration__error}
                    role="alert"
                  >
                    {errors.date}
                  </p>
                )}
              </div>

              <div className={styles.registration__field}>
                <label htmlFor="guests" className={styles.registration__label}>
                  Guests (1–8)
                </label>
                <input
                  ref={guestsRef}
                  id="guests"
                  name="guests"
                  type="number"
                  min={1}
                  max={8}
                  step={1}
                  value={values.guests}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.guests)}
                  aria-describedby={errors.guests ? 'guests-error' : undefined}
                  className={`${styles.registration__input} ${
                    errors.guests ? styles['registration__input--error'] : ''
                  }`}
                  required
                />
                {errors.guests && (
                  <p
                    id="guests-error"
                    className={styles.registration__error}
                    role="alert"
                  >
                    {errors.guests}
                  </p>
                )}
              </div>
            </div>

            <div className={styles.registration__field}>
              <label
                htmlFor="dietaryNotes"
                className={styles.registration__label}
              >
                Dietary notes (optional)
              </label>
              <textarea
                ref={dietaryNotesRef}
                id="dietaryNotes"
                name="dietaryNotes"
                rows={3}
                maxLength={MAX_DIETARY_LENGTH}
                value={values.dietaryNotes}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.dietaryNotes)}
                aria-describedby={
                  errors.dietaryNotes ? 'dietaryNotes-error' : undefined
                }
                className={`${styles.registration__textarea} ${
                  errors.dietaryNotes
                    ? styles['registration__input--error']
                    : ''
                }`}
              />
              {errors.dietaryNotes && (
                <p
                  id="dietaryNotes-error"
                  className={styles.registration__error}
                  role="alert"
                >
                  {errors.dietaryNotes}
                </p>
              )}
            </div>

            <button type="submit" className={styles.registration__submit}>
              Request a Table
            </button>

            <div
              role="status"
              aria-live="polite"
              className={styles.registration__status}
            >
              {isConfirmed && (
                <p className={styles.registration__confirmation}>
                  Thanks! Your request has been recorded locally. A booking is
                  not yet confirmed.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
