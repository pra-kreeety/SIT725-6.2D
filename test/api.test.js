const expect = require("chai").expect;
const request = require("request");

const baseUrl = "http://localhost:3000";

describe("API Tests", function () {
    // Test 1: Contact creation (valid)
    it("should create a contact with valid data", function (done) {
        request.post({
            url: `${baseUrl}/api/contact`,
            json: {
                firstName: "John",
                lastName: "Doe",
                email: "john@example.com",
                phone: "1234567890",
                message: "Interested in adopting"
            }
        }, function (error, response, body) {
            expect(body.statusCode).to.equal(200);
            expect(body.data).to.have.property("firstName", "John");
            done();
        });
    });

    // Test 2: Contact creation (missing fields)
    it("should fail to create a contact with missing fields", function (done) {
        request.post({
            url: `${baseUrl}/api/contact`,
            json: {
                firstName: "",
                lastName: "",
                email: "",
                message: ""
            }
        }, function (error, response, body) {
            expect(body.statusCode).to.equal(400);
            expect(body.message).to.include("Please provide all required fields");
            done();
        });
    });

    // Test 3: Get contacts
    it("should get all contacts", function (done) {
        request.get(`${baseUrl}/api/contacts`, function (error, response, body) {
            const res = JSON.parse(body);
            expect(res.statusCode).to.equal(200);
            expect(res.data).to.be.an("array");
            done();
        });
    });

    // Test 4: Get dogs
    it("should get all dogs", function (done) {
        request.get(`${baseUrl}/api/dogs`, function (error, response, body) {
            const res = JSON.parse(body);
            expect(res.statusCode).to.equal(200);
            expect(res.data).to.be.an("array");
            done();
        });
    });

    // Test 5: Seed dogs
    it("should seed dogs database", function (done) {
        request.get(`${baseUrl}/api/dogs/seed`, function (error, response, body) {
            const res = JSON.parse(body);
            expect(res.statusCode).to.equal(200);
            expect(res.data).to.be.an("array");
            expect(res.message).to.include("Database seeded successfully");
            done();
        });
    });
});
