import { describe,it,expect } from "@jest/globals";
import request from "supertest";
import {app} from "../index";

describe("Post /sum", () => {
    it("should return the sum of a and b", async () => {
        const res = await request(app).post("/sum").send({
            a: 1,
            b: 2,
        });
        console.log(res);
        expect(res.statusCode).toBe(200);
        expect(res.body.answer).toBe(3);
    });
});