export const RULES = {
    marksPercentage: {
      hard: [
        {
          id: "MIN_MARKS_HARD",
          validate: (value) => value !== "" && !isNaN(value),
          message: "Marks percentage is required."
        }
      ],
      soft: [
        {
          id: "MIN_MARKS_SOFT",
          validate: (value) => value >= 50,
          message: "Marks below 50% require exception approval."
        }
      ]
    },
  
    email: {
      hard: [
        {
          id: "VALID_EMAIL",
          validate: (value) =>
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
          message: "Please enter a valid email address."
        }
      ]
    },
  
    fullName: {
      hard: [
        {
          id: "NAME_REQUIRED",
          validate: (value) => value.trim().length > 2,
          message: "Full name must be at least 3 characters."
        }
      ]
    }
  };