# API Testing Guide - Postman Collection

## Base URL

```
http://localhost:3000/api
```

## 1. LOGIN

**Method:** POST  
**Endpoint:** `/login`  
**Headers:** Content-Type: application/json

**Body (JSON):**

```json
{
  "email": "sons@gmail.com",
  "password": "1234512345"
}
```

**Expected Response:**

```json
{
  "code": 0,
  "message": "Success",
  "requestId": "...",
  "data": {
    "user_id": "94927b7ca608e88d7976316cd17b7661",
    "name": "Son",
    "email": "sons@gmail.com",
    "phone": null,
    "type": "CLIENT",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "division_id": "1",
    "level": "ADMIN",
    "corporates": {
      "corporate_id": "70f092bd64341ae62090fb7330e9e131",
      "code": "MCP",
      "name": "SONS CORPs",
      "address": "456 Corporate Blvd, Business City, USA",
      "phone": ""
    }
  }
}
```

---

## 2. ITEM TYPES LIST

**Method:** GET  
**Endpoint:** `/item-types`  
**Headers:**

- Content-Type: application/json
- Authorization: Bearer {token_from_login}

**Query Parameters:**

- q (optional): Search term
- page (optional): Page number (default: 1)
- limit (optional): Items per page (default: 10)

**Example URL:** `/item-types?page=1&limit=10`

---

## 3. ROOMS LIST

**Method:** GET  
**Endpoint:** `/rooms`  
**Headers:**

- Content-Type: application/json
- Authorization: Bearer {token_from_login}

**Query Parameters:**

- q (optional): Search term
- page (optional): Page number (default: 1)
- limit (optional): Items per page (default: 10)

**Example URL:** `/rooms?page=1&limit=10`

---

## 4. ITEMS

### 4.1 Create Items (Batch)

**Method:** POST  
**Endpoint:** `/items/batch-create`  
**Headers:**

- Content-Type: application/json
- Authorization: Bearer {token_from_login}

**Body (JSON):**

```json
{
  "corporate_id": "70f092bd64341ae62090fb7330e9e131",
  "item_type_id": "b15cec40ffe51e7c35667df72b9011be",
  "room_id": "73b956cae3f11d880909f715e6135ef9",
  "reff_id": "",
  "procurement_date": "2024-02-01T17:00:00.000Z",
  "total_qty": 2,
  "details": [
    {
      "item_id": "300000000001"
    },
    {
      "item_id": "300000000002"
    }
  ]
}
```

### 4.2 List Items

**Method:** GET  
**Endpoint:** `/items`  
**Headers:**

- Content-Type: application/json
- Authorization: Bearer {token_from_login}

**Query Parameters:**

- q (optional): Search term
- room_id (optional): Filter by room
- item_type_id (optional): Filter by item type
- status (optional): Filter by status (REGISTERED, WASH, CLEAN, STORED, SENT, USED, DIRT, DEFECT)
- page (optional): Page number (default: 1)
- limit (optional): Items per page (default: 10)

**Example URL:** `/items?page=1&limit=10&status=REGISTERED`

### 4.3 Item Detail

**Method:** GET  
**Endpoint:** `/items/{item_id}`  
**Headers:**

- Content-Type: application/json
- Authorization: Bearer {token_from_login}

**Example URL:** `/items/3570000000006`

### 4.4 Update Item

**Method:** POST  
**Endpoint:** `/items/{item_id}/update`  
**Headers:**

- Content-Type: application/json
- Authorization: Bearer {token_from_login}

**Body (JSON):**

```json
{
  "item_type_id": "77484cc7d34c5d00d19428282b5f861d",
  "room_id": "098e85570d8723ebe7ddf8532f69517a",
  "corporate_id": "70f092bd64341ae62090fb7330e9e131"
}
```

---

## 5. TRANSACTIONS

### 5.1 Create Transaction

**Method:** POST  
**Endpoint:** `/in-transactions/create`  
**Headers:**

- Content-Type: application/json
- Authorization: Bearer {token_from_login}

**Body (JSON):**

```json
{
  "code": "",
  "transaction_date": "2025-01-25T00:00:00.000Z",
  "wash_type": "NORMAL",
  "infectious_type": "NON_INFECTIOUS",
  "total_weight": 0,
  "total_weight_scales": 0,
  "total_qty": 2,
  "corporate_id": "70f092bd64341ae62090fb7330e9e131",
  "details": [
    {
      "item_id": "3570000000006"
    },
    {
      "item_id": "3570000000007"
    }
  ]
}
```

### 5.2 List Transactions

**Method:** GET  
**Endpoint:** `/in-transactions`  
**Headers:**

- Content-Type: application/json
- Authorization: Bearer {token_from_login}

**Query Parameters:**

- q (optional): Search term
- page (optional): Page number (default: 1)
- limit (optional): Items per page (default: 10)

**Example URL:** `/in-transactions?page=1&limit=10`

---

## Testing Steps:

1. **Login first** to get the authentication token
2. **Copy the token** from the login response
3. **Add the token** to Authorization header as "Bearer {token}" for all other requests
4. **Test each endpoint** one by one

## Sample Item IDs for testing:

- 3570000000006
- 3570000000007
- 500000000001

## Sample Room IDs:

- 098e85570d8723ebe7ddf8532f69517a (R. Anaconda)
- 73b956cae3f11d880909f715e6135ef9 (R. Sanca)

## Sample Item Type IDs:

- 77484cc7d34c5d00d19428282b5f861d (Selimut)
- b15cec40ffe51e7c35667df72b9011be (Korden)

---

**Note:** Make sure your Next.js server is running on http://localhost:3000 before testing!
