export const DEFAULT_TIMEZONE = "Australia/Sydney";

export function getToday(timeZone: string = DEFAULT_TIMEZONE) {
    const today = new Date().toLocaleDateString('en-CA', { timeZone });
    return new Date(today);
}

export function getYesterday(timeZone: string = DEFAULT_TIMEZONE) {
    const yesterday =  getToday(timeZone).getTime() - 24 * 60 * 60 * 1000;
    return new Date(yesterday);
}

export function getMonthStart(date: Date) {
    const monthStart = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1));
    return new Date(monthStart);
}
