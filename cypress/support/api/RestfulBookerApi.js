/**
 * Thin Restful Booker API client for Cypress.
 * Keeps request details out of specs so tests stay readable.
 */
const bookerUrl = () => Cypress.env("BOOKER_BASE_URL");

export const RestfulBookerApi = {
  createToken(username, password) {
    return cy.request({
      method: "POST",
      url: `${bookerUrl()}/auth`,
      body: { username, password },
      failOnStatusCode: false,
    });
  },

  createBooking(booking) {
    return cy.request({
      method: "POST",
      url: `${bookerUrl()}/booking`,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: booking,
      failOnStatusCode: false,
    });
  },

  getBooking(bookingId) {
    return cy.request({
      method: "GET",
      url: `${bookerUrl()}/booking/${bookingId}`,
      headers: { Accept: "application/json" },
      failOnStatusCode: false,
    });
  },

  updateBooking(bookingId, booking, token) {
    return cy.request({
      method: "PUT",
      url: `${bookerUrl()}/booking/${bookingId}`,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: `token=${token}`,
      },
      body: booking,
      failOnStatusCode: false,
    });
  },

  deleteBooking(bookingId, token) {
    return cy.request({
      method: "DELETE",
      url: `${bookerUrl()}/booking/${bookingId}`,
      headers: {
        "Content-Type": "application/json",
        Cookie: `token=${token}`,
      },
      failOnStatusCode: false,
    });
  },
};
