const dateToString = (date) => new Date(date).toISOString();
/**
 * Get the timestamp in seconds
 * @param {Date|number} date - The date object or timestamp in milliseconds to get the timestamp from
 * @returns {number} - The timestamp in seconds
 */
const getTimestamp = (dateTime) => {
    let timestamp;
    if (dateTime instanceof Date) {
        timestamp = dateTime.getTime(); // Get the milliseconds timestamp from Date object
    } else if (typeof dateTime === 'number') {
        timestamp = dateTime; // Assume the number is already in milliseconds
    } else {
        timestamp = Date.now(); // Default to current time in milliseconds
    }
    return Math.floor(timestamp / 1000); // Convert milliseconds to seconds
};
/**
 * Calculates the Unix timestamp for the same day of the previous week.
 *
 * @param {Date} [date=new Date()] - The current date (optional). Defaults to the current date if not provided.
 * @returns {number} - The Unix timestamp (in seconds) for the same day last week.
 *
 * @example
 * // Get the timestamp for the same day last week from the current date
 * const timestamp = lastWeekTimeStamp();
 * console.log(timestamp);
 *
 * @example
 * // Get the timestamp for the same day last week from a specific date
 * const date = new Date('2024-08-20');
 * const timestamp = lastWeekTimeStamp(date);
 * console.log(timestamp);
 */
const lastWeekTimeStamp = (date) => {
    let currentDate = date || new Date();

    let lastWeekDate = new Date();
    lastWeekDate.setDate(currentDate.getDate() - 7);

    let unixTimestamp = Math.floor(lastWeekDate.getTime() / 1000);
    return unixTimestamp;
};

/**
 * Calculates the Unix timestamp for the same day of the previous month.
 *
 * @param {Date} [date=new Date()] - The current date (optional). Defaults to the current date if not provided.
 * @returns {number} - The Unix timestamp (in seconds) for the same day last month.
 *
 * @example
 * // Get the timestamp for the same day last month from the current date
 * const timestamp = lastMonthTimeStamp();
 * console.log(timestamp);
 *
 * @example
 * // Get the timestamp for the same day last month from a specific date
 * const date = new Date('2024-08-20');
 * const timestamp = lastMonthTimeStamp(date);
 * console.log(timestamp);
 */
const lastMonthTimeStamp = (date) => {
    let currentDate = date || new Date();

    let lastMonthDate = new Date(currentDate);
    lastMonthDate.setMonth(currentDate.getMonth() - 1);

    let unixTimestamp = Math.floor(lastMonthDate.getTime() / 1000);
    return unixTimestamp;
};

export { dateToString, getTimestamp, lastWeekTimeStamp, lastMonthTimeStamp };
