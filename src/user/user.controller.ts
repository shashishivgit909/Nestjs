import { Controller, Get } from '@nestjs/common';

@Controller('user')
export class UserController {
    @Get()
    getUsers() {
        return [];
    }

    @Get(":id")
    getUser() {
        return {}
    }
}


/*
Get("/user")
Get("/user/:id")
Post("/user")
*/