"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var prisma_1 = require("../lib/prisma");
var generateUniqueCode = function () {
    var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var code = '';
    for (var i = 0; i < 8; i++) {
        code += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return code;
};
// Function to check if the generated code already exists in the database
var codeExists = function (code) { return __awaiter(void 0, void 0, void 0, function () {
    var existingCode;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma_1.prisma.generatedCode.findUnique({
                    where: { code: code },
                })];
            case 1:
                existingCode = _a.sent();
                return [2 /*return*/, existingCode !== null];
        }
    });
}); };
// Function to insert a batch of codes into the database
var insertCodes = function (batchName, bookId, count) { return __awaiter(void 0, void 0, void 0, function () {
    var codes, i, uniqueCode, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                codes = [];
                i = 0;
                _a.label = 1;
            case 1:
                if (!(i < count)) return [3 /*break*/, 6];
                uniqueCode = generateUniqueCode();
                _a.label = 2;
            case 2: return [4 /*yield*/, codeExists(uniqueCode)];
            case 3:
                if (!_a.sent()) return [3 /*break*/, 4];
                uniqueCode = generateUniqueCode(); // Regenerate code if duplicate is found
                return [3 /*break*/, 2];
            case 4:
                codes.push({ code: uniqueCode, batchId: batchName, bookId: bookId });
                _a.label = 5;
            case 5:
                i++;
                return [3 /*break*/, 1];
            case 6:
                _a.trys.push([6, 8, , 9]);
                // Insert all the unique codes into the database
                return [4 /*yield*/, prisma_1.prisma.generatedCode.createMany({
                        data: codes,
                    })];
            case 7:
                // Insert all the unique codes into the database
                _a.sent();
                console.log("[".concat(new Date().toISOString(), "] Successfully inserted ").concat(count, " codes in ").concat(batchName));
                return [3 /*break*/, 9];
            case 8:
                error_1 = _a.sent();
                console.error("[".concat(new Date().toISOString(), "] Error inserting ").concat(batchName, ":"), error_1);
                return [3 /*break*/, 9];
            case 9: return [2 /*return*/];
        }
    });
}); };
// Function to insert all codes in large batches
var insertLargeBatch = function (totalCodes, batchSize, bookId) { return __awaiter(void 0, void 0, void 0, function () {
    var batchCount, i, batchName, error_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                batchCount = 1;
                i = 0;
                _a.label = 1;
            case 1:
                if (!(i < totalCodes)) return [3 /*break*/, 7];
                batchName = "Batch ".concat(batchCount);
                _a.label = 2;
            case 2:
                _a.trys.push([2, 4, , 5]);
                return [4 /*yield*/, insertCodes(batchName, bookId, batchSize)];
            case 3:
                _a.sent();
                return [3 /*break*/, 5];
            case 4:
                error_2 = _a.sent();
                console.error("[".concat(new Date().toISOString(), "] Failed to insert ").concat(batchName, ":"), error_2);
                return [3 /*break*/, 5];
            case 5:
                batchCount++;
                _a.label = 6;
            case 6:
                i += batchSize;
                return [3 /*break*/, 1];
            case 7: return [2 /*return*/];
        }
    });
}); };
// Main function to execute the script
var main = function () { return __awaiter(void 0, void 0, void 0, function () {
    var totalCodes, batchSize, bookId;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                totalCodes = 50000;
                batchSize = 5000;
                bookId = 'bookIdForBatch1';
                console.log("[".concat(new Date().toISOString(), "] Starting code generation..."));
                return [4 /*yield*/, insertLargeBatch(totalCodes, batchSize, bookId)];
            case 1:
                _a.sent();
                console.log("[".concat(new Date().toISOString(), "] Code generation completed."));
                return [2 /*return*/];
        }
    });
}); };
// Ensure Prisma disconnects properly on script completion or error
main()
    .catch(function (err) { return console.error("[".concat(new Date().toISOString(), "] Script failed:"), err); })
    .finally(function () {
    prisma_1.prisma.$disconnect();
    console.log("[".concat(new Date().toISOString(), "] Database connection closed."));
});
// Ensure disconnection on process exit
process.on('exit', function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma_1.prisma.$disconnect()];
            case 1:
                _a.sent();
                console.log("[".concat(new Date().toISOString(), "] Process exited. Database connection closed."));
                return [2 /*return*/];
        }
    });
}); });
