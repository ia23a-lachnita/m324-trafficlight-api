//require supertest
const request = require("supertest");
//url of localserver is assigned to app
const app = "http://localhost:3000";

describe("GET /api/welcome", () => {
    it("welcome message", async () => {
        return request(app)
            .get("/api/welcome")
            .expect('Content-Type', 'application/json; charset=utf-8')
            .expect(200)
            .then((res) => {
                expect(res.body.message).toBe("Welcome to Traffic-Light!");
                expect(res.body.status).toBe("success");
            });
    });
});

describe("GET /api/trafficlight", () => {
    it("out of order", async () => {
        return request(app)
            .get("/api/trafficlight")
            .expect('Content-Type', 'application/json; charset=utf-8')
            //be aware of empty spaces
            .expect(/{"message":"OUT OF ORDER","status":"success"}/)
            .expect(200);
    });
});

describe("GET /api/trafficlight/:color", () => {
    it("red", async () => {
        return request(app)
            .get("/api/trafficlight/red")
            .expect('Content-Type', 'application/json; charset=utf-8')
            .expect(/{"message":"DON'T WALK!","status":"success"}/)
            .expect(200);
    });

    it("green", async () => {
        return request(app)
            .get("/api/trafficlight/green")
            .expect('Content-Type', 'application/json; charset=utf-8')
            .expect(/{"message":"WALK!","status":"success"}/)
            .expect(200);
    });

    it("orange", async () => {
        return request(app)
            .get("/api/trafficlight/orange")
            .expect('Content-Type', 'application/json; charset=utf-8')
            .expect(/{"message":"ATTENTION!","status":"success"}/)
            .expect(200);
    });
});
