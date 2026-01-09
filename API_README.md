# Registration & Login with SMS code


Description: If the user doesn't exist, he'll be created. If user exists, he'll just log in.
### Sending verification code


<https://lammi.sky-ddns.kz:8000/auth/send_sms/>


**Method: POST**


Request Body
```
{
   "phone_number": 77022579290
}
```


Response


**201 Created**
```
{
  "uid":"99cc0bd93107402cb15631ed629239ff",
  "phone_number":"77022579290"
}
```


### Verifying code
<https://lammi.sky-ddns.kz:8000/auth/verify_sms/>


**Method: POST**


Request body
```
{
   "uid":"99cc0bd93107402cb15631ed629239ff",
   "code":0000
}
```
Response


**200 OK**
```
{
  {
   "user_id": 1,
   "phone_number": "77022579290",
   "token": {
       "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTcyMDE4OTQ2NywiaWF0IjoxNzIwMTAzMDY3LCJqdGkiOiI3NWQxMDBhNjM0MTA0NGZiODVlYWZlYWUzMzAzNWU0NyIsInVzZXJfaWQiOjV9.imqmgmgZgn1kic0F4KVXbRy3cbDp5-cVc1B27PNmwZw",
       "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzIwMTAzMzY3LCJpYXQiOjE3MjAxMDMwNjcsImp0aSI6IjYzZGM4YWI3NzgzYzQyOWU5YTFlMmI3ZWY1ZjZhZGE0IiwidXNlcl9pZCI6NX0.V_5JoktypUThBHjSJqQEfHLmuOwfK42SLYhiVVabBB4"
   }
}
}
```

--------------------------

# Refresh token

<https://lammi.sky-ddns.kz:8000/auth/refresh/>

**Method:POST**

Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```

Request Body

```
{"refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTcyMDcwMTcwNiwiaWF0IjoxNzIwNjE1MzA2LCJqdGkiOiIzMWRkMWJlNzA0Y2M0ZjhiODk5MTRhYmM1M2UyY2M1YiIsInVzZXJfaWQiOjV9.FiK928FOR7R7cegljO03Zt5XTpmHwpD499_EBsOnCkA"
}

```

Response

**200 OK**

```
{
    "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzIwNjE1NzcxLCJpYXQiOjE3MjA2MTUzMDYsImp0aSI6IjIxMGRkNWY0ZTAwMDQ0MTliZTQ5Zjc5ZDdmM2EyMzIwIiwidXNlcl9pZCI6NX0.MW7t27O9ky6LkjmEhyJheu-d11jkXX0JaFkt3t8_azk"
}
```

---------------------------

# Get user information

<https://lammi.sky-ddns.kz:8000/auth/profile/>

**Method:GET**

Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```

Response

**200 OK**

```
{
    "id": 1,
    "first_name": "Jones",
    "last_name": "Kalmukhambet",
    "phone_number": "77473092319",
    "email": "lol@mail.ru",
    "profile_photo": null,
    "bonus": 24768.0,
    "orders": [
        {
            "id": 2,
            "user": 1,
            "status": "completed",
            "delivery_date": "2024-07-17T11:43:06Z",
            "delivery_address": null,
            "delivery_price": 2000,
            "discount_price": 0.0,
            "bonus_price": 200.0,
            "total_price": 1800.0,
            "carts": [],
            "transaction_id": "10",
            "verified": false,
            "error_code": "200",
            "error_text": "10"
        },
        {
            "id": 3,
            "user": 1,
            "status": "completed",
            "delivery_date": "2024-07-16T11:42:59Z",
            "delivery_address": null,
            "delivery_price": 2000,
            "discount_price": 0.0,
            "bonus_price": 24768.0,
            "total_price": -7768.0,
            "carts": [
                {
                    "id": 2,
                    "item": 1,
                    "item_details": {
                        "id": 1,
                        "mmid": "32",
                        "account_id": "68",
                        "archived": false,
                        "description": "",
                        "name": "Macbook",
                        "code": null,
                        "quantity": 0,
                        "effective_vat": 0,
                        "effective_vat_enabled": false,
                        "vat": 0,
                        "vat_enabled": false,
                        "volume": null,
                        "min_price": 5000.0,
                        "sale_price": 5000.0,
                        "buy_price": 5000.0,
                        "category": {
                            "id": 1,
                            "mmid": "35",
                            "name": "Phones",
                            "updated": null,
                            "external_code": null,
                            "use_parent_vat": false,
                            "archived": false,
                            "updated_at": "2024-07-11T07:03:37.872756Z",
                            "href": null
                        },
                        "weight": null,
                        "href": null,
                        "updated_at": "2024-07-11T07:06:47.543738Z",
                        "tags": [
                            {
                                "id": 1,
                                "name": "tech"
                            }
                        ],
                        "is_new": false,
                        "is_hit": false,
                        "discount": 0,
                        "usage": "",
                        "extra_info": "",
                        "ingredients": "",
                        "in_stock": false,
                        "shade": null,
                        "main_photo": null,
                        "reviews": [],
                        "average_rating": 0
                    },
                    "quantity": 3,
                    "order": 3
                }
            ],
            "transaction_id": null,
            "verified": false,
            "error_code": "200",
            "error_text": ""
        },
    ]
}
```

------------------------

# Update user profile
<https://lammi.sky-ddns.kz:8000/auth/profile/>

**Method:PATCH**

Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```
Request Body
```
{
  "first_name": "Zhanserik",
  "last_name": "Kalmukhambet",
  "email": "bla@gmail.com"
}

```

Response

**200 OK**

```
{
    "id": 1,
    "first_name": "Jones",
    "last_name": "Kalmukhambet",
    "phone_number": "77473092319",
    "email": "lol@mail.ru",
    "profile_photo": null,
    "bonus": 24768.0,
    "orders": [
        {
            "id": 2,
            "user": 1,
            "status": "completed",
            "delivery_date": "2024-07-17T11:43:06Z",
            "delivery_address": null,
            "delivery_price": 2000,
            "discount_price": 0.0,
            "bonus_price": 200.0,
            "total_price": 1800.0,
            "carts": [],
            "transaction_id": "10",
            "verified": false,
            "error_code": "200",
            "error_text": "10"
        },
        {
            "id": 3,
            "user": 1,
            "status": "completed",
            "delivery_date": "2024-07-16T11:42:59Z",
            "delivery_address": null,
            "delivery_price": 2000,
            "discount_price": 0.0,
            "bonus_price": 24768.0,
            "total_price": -7768.0,
            "carts": [
                {
                    "id": 2,
                    "item": 1,
                    "item_details": {
                        "id": 1,
                        "mmid": "32",
                        "account_id": "68",
                        "archived": false,
                        "description": "",
                        "name": "Macbook",
                        "code": null,
                        "quantity": 0,
                        "effective_vat": 0,
                        "effective_vat_enabled": false,
                        "vat": 0,
                        "vat_enabled": false,
                        "volume": null,
                        "min_price": 5000.0,
                        "sale_price": 5000.0,
                        "buy_price": 5000.0,
                        "category": {
                            "id": 1,
                            "mmid": "35",
                            "name": "Phones",
                            "updated": null,
                            "external_code": null,
                            "use_parent_vat": false,
                            "archived": false,
                            "updated_at": "2024-07-11T07:03:37.872756Z",
                            "href": null
                        },
                        "weight": null,
                        "href": null,
                        "updated_at": "2024-07-11T07:06:47.543738Z",
                        "tags": [
                            {
                                "id": 1,
                                "name": "tech"
                            }
                        ],
                        "is_new": false,
                        "is_hit": false,
                        "discount": 0,
                        "usage": "",
                        "extra_info": "",
                        "ingredients": "",
                        "in_stock": false,
                        "shade": null,
                        "main_photo": null,
                        "reviews": [],
                        "average_rating": 0
                    },
                    "quantity": 3,
                    "order": 3
                }
            ],
            "transaction_id": null,
            "verified": false,
            "error_code": "200",
            "error_text": ""
        },
    ]
}
```

----------------

# Get categories

Full list without pagination

**Method: GET**

<https://lammi.sky-ddns.kz:8000/api/categories/>

**Query Parameters**
```
?name=Phones
```

Response

**200 OK**
```
{
    "count": 2,
    "next": null,
    "previous": null,
    "results": [
        {
            "id": 1,
            "mmid": "35",
            "name": "Phones",
            "updated": null,
            "external_code": null,
            "use_parent_vat": false,
            "archived": false,
            "updated_at": "2024-07-11T07:03:37.872756Z",
            "href": null,
            "items_quantity": 5
        },
        {
            "id": 2,
            "mmid": "203r48",
            "name": "Laptops",
            "updated": null,
            "external_code": null,
            "use_parent_vat": false,
            "archived": false,
            "updated_at": "2024-07-23T05:56:39.772168Z",
            "href": null,
            "items_quantity": 0
        }
    ]
}   
```
# Get category by id

<https://lammi.sky-ddns.kz:8000/api/categories/1/>

**Method: GET**

Response

**200 OK**
```
{
    "id": 1,
    "mmid": "35",
    "name": "Phones",
    "updated": null,
    "external_code": null,
    "use_parent_vat": false,
    "archived": false,
    "updated_at": "2024-07-11T07:03:37.872756Z",
    "href": null,
    "items_quantity": 5
}
```

----------------------

# Get items

<https://lammi.sky-ddns.kz:8000/api/items/>

**Query Parameters**
```
?product_id=777  #  related items
?category_id=11
?is_new=False
?is_hit=True
?tags_id=1,2,3
?name=iphone15
?cost_start=150000
?cost_end=300000
```

**Method: GET**

Response

**200 OK**
```
{
    "count": 1003,
    "next": "http://localhost:8000/api/items/?page=2",
    "previous": null,
    "results": [
        {
            "id": 1303,
            "mmid": "0932d1ae-2a56-11ef-0a80-05c60009cba4",
            "account_id": "273e7449-27c2-11ef-0a80-0b5d0000329a",
            "archived": true,
            "description": "",
            "name": "INFLUENCE тональная основа 02",
            "code": "03429",
            "quantity": 0,
            "effective_vat": 0,
            "effective_vat_enabled": false,
            "vat": 0,
            "vat_enabled": false,
            "volume": 0.0,
            "min_price": 0.0,
            "sale_price": 599000.0,
            "buy_price": 307200.0,
            "category": {
                "id": 1,
                "mmid": "35",
                "name": "Phones",
                "updated": null,
                "external_code": null,
                "use_parent_vat": false,
                "archived": false,
                "updated_at": "2024-07-11T07:03:37.872756Z",
                "href": null
            },
            "weight": 0.0,
            "href": "https://online.moysklad.ru/app/#good/edit?id=0932c747-2a56-11ef-0a80-05c60009cba2",
            "updated_at": "2024-07-23T05:57:02.024452Z",
            "tags": [
                {
                    "id": 1,
                    "name": "tech"
                }
            ],
            "is_new": false,
            "is_hit": false,
            "discount": 0,
            "usage": "",
            "extra_info": "",
            "ingredients": "",
            "in_stock": false,
            "shade": null,
            "main_photo": null,
            "reviews": [],
            "average_rating": 0
        },
        {
            "id": 1302,
            "mmid": "092def9a-2a56-11ef-0a80-05c60009cb9f",
            "account_id": "273e7449-27c2-11ef-0a80-0b5d0000329a",
            "archived": true,
            "description": "",
            "name": "Точилка Youyi",
            "code": "02294",
            "quantity": 0,
            "effective_vat": 0,
            "effective_vat_enabled": false,
            "vat": 0,
            "vat_enabled": false,
            "volume": 0.0,
            "min_price": 0.0,
            "sale_price": 30000.0,
            "buy_price": 12500.0,
            "category": {
                "id": 1,
                "mmid": "35",
                "name": "Phones",
                "updated": null,
                "external_code": null,
                "use_parent_vat": false,
                "archived": false,
                "updated_at": "2024-07-11T07:03:37.872756Z",
                "href": null
            },
            "weight": 0.0,
            "href": "https://online.moysklad.ru/app/#good/edit?id=092de2ed-2a56-11ef-0a80-05c60009cb9d",
            "updated_at": "2024-07-23T05:57:12.975229Z",
            "tags": [
                {
                    "id": 1,
                    "name": "tech"
                }
            ],
            "is_new": false,
            "is_hit": false,
            "discount": 0,
            "usage": "",
            "extra_info": "",
            "ingredients": "",
            "in_stock": false,
            "shade": null,
            "main_photo": null,
            "reviews": [],
            "average_rating": 0
        }
    ]
}     
``` 

-----------------------

# Get item by id
<https://lammi.sky-ddns.kz:8000/api/items/1/>

**Method: GET**

Response

**200 OK**

```
{
    "id": 1,
    "mmid": "32",
    "account_id": "68",
    "archived": false,
    "description": "",
    "name": "Macbook",
    "code": null,
    "quantity": 0,
    "effective_vat": 0,
    "effective_vat_enabled": false,
    "vat": 0,
    "vat_enabled": false,
    "volume": null,
    "min_price": 5000.0,
    "sale_price": 5000.0,
    "buy_price": 5000.0,
    "category": {
        "id": 1,
        "mmid": "35",
        "name": "Phones",
        "updated": null,
        "external_code": null,
        "use_parent_vat": false,
        "archived": false,
        "updated_at": "2024-07-11T07:03:37.872756Z",
        "href": null
    },
    "weight": null,
    "href": null,
    "updated_at": "2024-07-11T07:06:47.543738Z",
    "tags": [
        {
            "id": 1,
            "name": "tech"
        }
    ],
    "is_new": false,
    "is_hit": false,
    "discount": 0,
    "usage": "",
    "extra_info": "",
    "ingredients": "",
    "in_stock": false,
    "shade": null,
    "main_photo": null,
    "reviews": [],
    "average_rating": 0
}
```

--------------------

# Get tags

Full list without pagination

<https://lammi.sky-ddns.kz:8000/api/tags/>

**Query Parameters**
```
?is_brand=True
```

**Method: GET**

Response

**200 OK**
```
[
    {
        "id": 2,
        "name": "mini",
        "items_count": 1
    },
    {
        "id": 1,
        "name": "tech",
        "items_count": 5
    }
]
```

-------------------------

# Get tag by id
<https://lammi.sky-ddns.kz:8000/api/tags/2/>

**Method: GET**

Response

**200 OK**


```
{
    "id": 2,
    "name": "Sun shine",
    "items_count": 1
}
```

--------------------------

# Get reviews

<https://lammi.sky-ddns.kz:8000/api/reviews/>

**Method: GET**

Response

**200 OK**

```
{
    "count": 11,
    "next": null,
    "previous": null,
    "results": [
        {
            "id": 2,
            "rating": 2,
            "author": 5,
            "date": "2024-07-05T12:12:35.136459Z",
            "pros": "Ok",
            "cons": "haven't felt yet",
            "comment": "is going well",
            "item": 1985
        },
        {
            "id": 3,
            "rating": 3,
            "author": 5,
            "date": "2024-07-05T12:14:11.766071Z",
            "pros": "SW d",
            "cons": "Without allergy",
            "comment": "fast delivery",
            "item": 1984
        }
    ]
}
```

-----------------------

# Get review by id

<https://lammi.sky-ddns.kz:8000/api/reviews/2/>

**Method: GET**

Response

**200 OK**
```
{
    "id": 2,
    "rating": 2,
    "author": 5,
    "date": "2024-07-05T12:12:35.136459Z",
    "pros": "Ok",
    "cons": "haven't felt yet",
    "comment": "is going well",
    "item": 1985
}
```

------------------------

# Create review

<https://lammi.sky-ddns.kz:8000/api/reviews/>

**Method: POST**

Request Header

```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```
Request Body

```
{
    "rating":5,
    "author":5,
    "date":"2024-07-04T16:09:17Z",
    "pros":"Sfe",
    "cons":"Perfect",
    "comment":"Best service",
    "item": 3802
}
```
Response

**201 Created**

```
{
    "id": 14,
    "rating": 5,
    "author": 5,
    "date": "2024-07-10T12:00:45.807107Z",
    "pros": "Sfe",
    "cons": "Perfect",
    "comment": "Best service",
    "item": 3802
}
```

----------------------

# Delete review by id

<https://lammi.sky-ddns.kz:8000/api/reviews/1/>

**Method: DELETE**

****

Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```
Response

**204 No Content**
```
{
}
```

-------------------

# Get orders

<https://lammi.sky-ddns.kz:8000/api/orders/>

**Query Parameters**
```
?order_by=delivery_date
?order_by=-delivery_date
?order_by=total_price
?order_by=-total_price
```

**Method: GET**

Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```

Response

**200 OK**

```
{
    "count": 7,
    "next": null,
    "previous": null,
    "results": [
        {
            "id": 2,
            "user": 1,
            "status": "completed",
            "delivery_date": "2024-07-17T11:43:06Z",
            "delivery_address": null,
            "delivery_price": 2000,
            "discount_price": 0.0,
            "bonus_price": 200.0,
            "total_price": 1800.0,
            "carts": [],
            "transaction_id": "10",
            "verified": false,
            "error_code": "200",
            "error_text": "10"
        },
        {
            "id": 3,
            "user": 1,
            "status": "completed",
            "delivery_date": "2024-07-16T11:42:59Z",
            "delivery_address": null,
            "delivery_price": 2000,
            "discount_price": 0.0,
            "bonus_price": 24768.0,
            "total_price": -7768.0,
            "carts": [
                {
                    "id": 2,
                    "item": 1,
                    "item_details": {
                        "id": 1,
                        "mmid": "32",
                        "account_id": "68",
                        "archived": false,
                        "description": "",
                        "name": "Macbook",
                        "code": null,
                        "quantity": 0,
                        "effective_vat": 0,
                        "effective_vat_enabled": false,
                        "vat": 0,
                        "vat_enabled": false,
                        "volume": null,
                        "min_price": 5000.0,
                        "sale_price": 5000.0,
                        "buy_price": 5000.0,
                        "category": {
                            "id": 1,
                            "mmid": "35",
                            "name": "Phones",
                            "updated": null,
                            "external_code": null,
                            "use_parent_vat": false,
                            "archived": false,
                            "updated_at": "2024-07-11T07:03:37.872756Z",
                            "href": null
                        },
                        "weight": null,
                        "href": null,
                        "updated_at": "2024-07-11T07:06:47.543738Z",
                        "tags": [
                            {
                                "id": 1,
                                "name": "tech"
                            }
                        ],
                        "is_new": false,
                        "is_hit": false,
                        "discount": 0,
                        "usage": "",
                        "extra_info": "",
                        "ingredients": "",
                        "in_stock": false,
                        "shade": null,
                        "main_photo": null,
                        "reviews": [],
                        "average_rating": 0
                    },
                    "quantity": 3,
                    "order": 3
                }
            ],
            "transaction_id": null,
            "verified": false,
            "error_code": "200",
            "error_text": ""
        }
    ]
}
```

-------------------

# Get order by id
<https://lammi.sky-ddns.kz:8000/api/orders/3/>

**Method: GET**

Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```

Response

**200 OK**
```
{
    "id": 3,
    "user": 1,
    "status": "completed",
    "delivery_date": "2024-07-16T11:42:59Z",
    "delivery_address": null,
    "delivery_price": 2000,
    "discount_price": 0.0,
    "bonus_price": 24768.0,
    "total_price": -7768.0,
    "carts": [
        {
            "id": 2,
            "item": 1,
            "item_details": {
                "id": 1,
                "mmid": "32",
                "account_id": "68",
                "archived": false,
                "description": "",
                "name": "Macbook",
                "code": null,
                "quantity": 0,
                "effective_vat": 0,
                "effective_vat_enabled": false,
                "vat": 0,
                "vat_enabled": false,
                "volume": null,
                "min_price": 5000.0,
                "sale_price": 5000.0,
                "buy_price": 5000.0,
                "category": {
                    "id": 1,
                    "mmid": "35",
                    "name": "Phones",
                    "updated": null,
                    "external_code": null,
                    "use_parent_vat": false,
                    "archived": false,
                    "updated_at": "2024-07-11T07:03:37.872756Z",
                    "href": null
                },
                "weight": null,
                "href": null,
                "updated_at": "2024-07-11T07:06:47.543738Z",
                "tags": [
                    {
                        "id": 1,
                        "name": "tech"
                    }
                ],
                "is_new": false,
                "is_hit": false,
                "discount": 0,
                "usage": "",
                "extra_info": "",
                "ingredients": "",
                "in_stock": false,
                "shade": null,
                "main_photo": null,
                "reviews": [],
                "average_rating": 0
            },
            "quantity": 3,
            "order": 3
        }
    ],
    "transaction_id": null,
    "verified": false,
    "error_code": "200",
    "error_text": ""
}
```

------------------

# Delete order
<https://lammi.sky-ddns.kz:8000/api/orders/3/>

**Method: DELETE**

Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```
Response

**204 No Content**
```
{
}
```

-----------------------

# Create cart
<https://lammi.sky-ddns.kz:8000/api/carts/>

**Method: POST**

Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```
Request Body
```
{
    "item": 1299
}
```
Response

**201 Created**
```
{
    "id": 21,
    "item": 1299,
    "item_details": {
        "id": 1299,
        "mmid": "091fd134-2a56-11ef-0a80-05c60009cb90",
        "account_id": "273e7449-27c2-11ef-0a80-0b5d0000329a",
        "archived": true,
        "description": "",
        "name": "Микробраш Lammi со склада",
        "code": "01614",
        "quantity": 0,
        "effective_vat": 0,
        "effective_vat_enabled": false,
        "vat": 0,
        "vat_enabled": false,
        "volume": 0.0,
        "min_price": 0.0,
        "sale_price": 0.0,
        "buy_price": 0.0,
        "category": {
            "mmid": "",
            "name": "",
            "updated": null,
            "external_code": "",
            "use_parent_vat": false,
            "archived": false,
            "href": ""
        },
        "weight": 0.0,
        "href": "https://online.moysklad.ru/app/#good/edit?id=091f60b1-2a56-11ef-0a80-05c60009cb8e",
        "updated_at": "2024-07-22T11:41:21.289369Z",
        "tags": [],
        "is_new": false,
        "is_hit": false,
        "discount": 0,
        "usage": null,
        "extra_info": null,
        "ingredients": null,
        "in_stock": false,
        "shade": null,
        "main_photo": null,
        "reviews": [],
        "average_rating": 0
    },
    "quantity": 1,
    "order": 8
}
```

------------------------

# Update cart
<https://lammi.sky-ddns.kz:8000/api/carts/21/>

**Method: PATCH**

Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```
Request Body
```
{
    "quantity":5
}
```
Response

**200 OK**

```

{
    "id": 21,
    "item": 1299,
    "item_details": {
        "id": 1299,
        "mmid": "091fd134-2a56-11ef-0a80-05c60009cb90",
        "account_id": "273e7449-27c2-11ef-0a80-0b5d0000329a",
        "archived": true,
        "description": "",
        "name": "Микробраш Lammi со склада",
        "code": "01614",
        "quantity": 0,
        "effective_vat": 0,
        "effective_vat_enabled": false,
        "vat": 0,
        "vat_enabled": false,
        "volume": 0.0,
        "min_price": 0.0,
        "sale_price": 0.0,
        "buy_price": 0.0,
        "category": {
            "mmid": "",
            "name": "",
            "updated": null,
            "external_code": "",
            "use_parent_vat": false,
            "archived": false,
            "href": ""
        },
        "weight": 0.0,
        "href": "https://online.moysklad.ru/app/#good/edit?id=091f60b1-2a56-11ef-0a80-05c60009cb8e",
        "updated_at": "2024-07-22T11:41:21.289369Z",
        "tags": [],
        "is_new": false,
        "is_hit": false,
        "discount": 0,
        "usage": null,
        "extra_info": null,
        "ingredients": null,
        "in_stock": false,
        "shade": null,
        "main_photo": null,
        "reviews": [],
        "average_rating": 0
    },
    "quantity": 5,
    "order": 8
}
```

--------------------

# Delete cart
<https://lammi.sky-ddns.kz:8000/api/carts/21/>

**Method: DELETE**

Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```
Response

**204 No Content**
```
{
}
```

----------------------

# Create favorite item
<https://lammi.sky-ddns.kz:8000/api/favorite_items/>

**Method: POST**

Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```
Request Body
```
{
    "item": 1300
}
```
Response

**201 Created**
```
{
    "id": 3,
    "item": {
        "id": 1300,
        "mmid": "09246840-2a56-11ef-0a80-05c60009cb95",
        "account_id": "273e7449-27c2-11ef-0a80-0b5d0000329a",
        "archived": true,
        "description": "",
        "name": "Губнушки Lammi со склада",
        "code": "02177",
        "quantity": 0,
        "effective_vat": 0,
        "effective_vat_enabled": false,
        "vat": 0,
        "vat_enabled": false,
        "volume": 0.0,
        "min_price": 0.0,
        "sale_price": 0.0,
        "buy_price": 0.0,
        "category": {
            "mmid": "",
            "name": "",
            "updated": null,
            "external_code": "",
            "use_parent_vat": false,
            "archived": false,
            "href": ""
        },
        "weight": 0.0,
        "href": "https://online.moysklad.ru/app/#good/edit?id=09246100-2a56-11ef-0a80-05c60009cb93",
        "updated_at": "2024-07-22T11:41:21.294367Z",
        "tags": [],
        "is_new": false,
        "is_hit": false,
        "discount": 0,
        "usage": null,
        "extra_info": null,
        "ingredients": null,
        "in_stock": false,
        "shade": null,
        "main_photo": null,
        "reviews": [],
        "average_rating": 0
    }
}

--------------------------

```
# Get favorite items
<https://lammi.sky-ddns.kz:8000/api/favorite_items/>

**Method: PATCH**


Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```
Response

**200 OK**

```

{
    "count": 2,
    "next": null,
    "previous": null,
    "results": [
        {
            "id": 1,
            "item": {
                "id": 1303,
                "mmid": "0932d1ae-2a56-11ef-0a80-05c60009cba4",
                "account_id": "273e7449-27c2-11ef-0a80-0b5d0000329a",
                "archived": true,
                "description": "",
                "name": "INFLUENCE тональная основа 02",
                "code": "03429",
                "quantity": 0,
                "effective_vat": 0,
                "effective_vat_enabled": false,
                "vat": 0,
                "vat_enabled": false,
                "volume": 0.0,
                "min_price": 0.0,
                "sale_price": 599000.0,
                "buy_price": 307200.0,
                "category": {
                    "id": 1,
                    "mmid": "35",
                    "name": "Phones",
                    "updated": null,
                    "external_code": null,
                    "use_parent_vat": false,
                    "archived": false,
                    "updated_at": "2024-07-11T07:03:37.872756Z",
                    "href": null
                },
                "weight": 0.0,
                "href": "https://online.moysklad.ru/app/#good/edit?id=0932c747-2a56-11ef-0a80-05c60009cba2",
                "updated_at": "2024-07-23T05:57:02.024452Z",
                "tags": [
                    {
                        "id": 1,
                        "name": "tech"
                    }
                ],
                "is_new": false,
                "is_hit": false,
                "discount": 0,
                "usage": "",
                "extra_info": "",
                "ingredients": "",
                "in_stock": false,
                "shade": null,
                "main_photo": null,
                "reviews": [],
                "average_rating": 0
            }
        },
        {
            "id": 2,
            "item": {
                "id": 1295,
                "mmid": "090c1555-2a56-11ef-0a80-05c60009caf0",
                "account_id": "273e7449-27c2-11ef-0a80-0b5d0000329a",
                "archived": true,
                "description": "",
                "name": "Нитки Lammi со склада",
                "code": "02760",
                "quantity": 0,
                "effective_vat": 0,
                "effective_vat_enabled": false,
                "vat": 0,
                "vat_enabled": false,
                "volume": 0.0,
                "min_price": 0.0,
                "sale_price": 0.0,
                "buy_price": 0.0,
                "category": {
                    "mmid": "",
                    "name": "",
                    "updated": null,
                    "external_code": "",
                    "use_parent_vat": false,
                    "archived": false,
                    "href": ""
                },
                "weight": 0.0,
                "href": "https://online.moysklad.ru/app/#good/edit?id=090c0e2a-2a56-11ef-0a80-05c60009caee",
                "updated_at": "2024-07-22T11:41:21.268297Z",
                "tags": [],
                "is_new": false,
                "is_hit": false,
                "discount": 0,
                "usage": null,
                "extra_info": null,
                "ingredients": null,
                "in_stock": false,
                "shade": null,
                "main_photo": null,
                "reviews": [],
                "average_rating": 0
            }
        }
    ]
}

--------------------------

```
# Delete favorite item
<https://lammi.sky-ddns.kz:8000/api/favorite_items/1/>

**Method: DELETE**

Request Header
```
"Authorization": "Bearer YWRtaW5AYmVrYXR5cmtlYmFldjE6U21vb2prZTEyMyE="
```
Response

**204 No Content**
```
{
}
```

--------------------------

# Get order details for payment
<https://lammi.sky-ddns.kz:8000/payment_details/3/>

**Method: GET**

Response

**200 OK**

```

{
    "status": "new",
    "invoice_id": 7,
    "account_id": 1,
    "amount": 16832.0,
    "email": "irocket@mail.kz"
}

```