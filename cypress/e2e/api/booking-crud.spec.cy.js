import { RestfulBookerApi } from "../../support/api/RestfulBookerApi";

describe("Restful Booker — Booking CRUD API", () => {
  let bookingPayload;
  let updatePayload;

  const authenticate = () => {
    return RestfulBookerApi.createToken(
      Cypress.env("BOOKER_USERNAME"),
      Cypress.env("BOOKER_PASSWORD"),
    ).then((response) => {
      expect(response.status, "auth should succeed").to.eq(200);
      expect(response.body.token).to.be.a("string").and.not.be.empty;
      return response.body.token;
    });
  };

  const createBooking = (payload = bookingPayload) => {
    return RestfulBookerApi.createBooking(payload).then((response) => {
      expect(response.status, "create should succeed").to.eq(200);
      expect(response.body.bookingid).to.be.a("number");
      return {
        bookingId: response.body.bookingid,
        booking: response.body.booking,
      };
    });
  };

  before(() => {
    cy.fixture("api/booking.json").then((data) => {
      bookingPayload = data.create;
      updatePayload = data.update;
    });
  });

  it("[BOOKER-001] should create a booking with valid required fields", () => {
    // Act
    RestfulBookerApi.createBooking(bookingPayload).then((response) => {
      // Assert
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("bookingid");
      expect(response.body.booking).to.deep.include({
        firstname: bookingPayload.firstname,
        lastname: bookingPayload.lastname,
        totalprice: bookingPayload.totalprice,
        depositpaid: bookingPayload.depositpaid,
        additionalneeds: bookingPayload.additionalneeds,
      });
      expect(response.body.booking.bookingdates).to.deep.eq(
        bookingPayload.bookingdates,
      );
    });
  });

  it("[BOOKER-002] should read an existing booking by id", () => {
    // Arrange
    createBooking().then(({ bookingId }) => {
      // Act
      RestfulBookerApi.getBooking(bookingId).then((response) => {
        // Assert
        expect(response.status).to.eq(200);
        expect(response.body.firstname).to.eq(bookingPayload.firstname);
        expect(response.body.lastname).to.eq(bookingPayload.lastname);
        expect(response.body.totalprice).to.eq(bookingPayload.totalprice);
        expect(response.body.bookingdates).to.deep.eq(
          bookingPayload.bookingdates,
        );
      });
    });
  });

  it("[BOOKER-003] should update a booking when authenticated", () => {
    // Arrange
    authenticate().then((token) => {
      createBooking().then(({ bookingId }) => {
        // Act
        RestfulBookerApi.updateBooking(bookingId, updatePayload, token).then(
          (response) => {
            // Assert
            expect(response.status).to.eq(200);
            expect(response.body.firstname).to.eq(updatePayload.firstname);
            expect(response.body.lastname).to.eq(updatePayload.lastname);
            expect(response.body.totalprice).to.eq(updatePayload.totalprice);
            expect(response.body.depositpaid).to.eq(updatePayload.depositpaid);
            expect(response.body.additionalneeds).to.eq(
              updatePayload.additionalneeds,
            );
          },
        );
      });
    });
  });

  it("[BOOKER-004] should reject update when auth token is missing", () => {
    // Arrange
    createBooking().then(({ bookingId }) => {
      // Act — negative case: no Cookie / token header
      cy.request({
        method: "PUT",
        url: `${Cypress.env("BOOKER_BASE_URL")}/booking/${bookingId}`,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: updatePayload,
        failOnStatusCode: false,
      }).then((response) => {
        // Assert — Restful Booker returns 403 Forbidden without auth
        expect(response.status).to.eq(403);
      });
    });
  });

  it("[BOOKER-005] should return 404 for a non-existent booking id", () => {
    // Act — negative case: invalid ID
    RestfulBookerApi.getBooking(999999999).then((response) => {
      // Assert
      expect(response.status).to.eq(404);
    });
  });

  it("[BOOKER-006] should delete a booking when authenticated", () => {
    // Arrange
    authenticate().then((token) => {
      createBooking().then(({ bookingId }) => {
        // Act
        RestfulBookerApi.deleteBooking(bookingId, token).then((response) => {
          // Assert
          expect(response.status).to.eq(201);

          RestfulBookerApi.getBooking(bookingId).then((getResponse) => {
            expect(getResponse.status).to.eq(404);
          });
        });
      });
    });
  });
});
