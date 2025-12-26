import { prisma } from "./lib/prisma";

async function run() {

    // create user
    // const createUser = await prisma.user.create({
    //     data: {
    //         name: "Taslima",
    //         email: "tas@gmail.com"
    //     }
    // })

    // console.log(createUser);

    // create post for user 1
    // const createPost = await prisma.post.create({
    //     data: {
    //         title: 'this is first title',
    //         content: 'This is a big content',
    //         authorId: 1
    //     }
    // })

    // console.log(createPost);

    // create a profile
    // const createProfile = await prisma.profile.create({
    //     data: {
    //         bio: "web dev at ph",
    //         userId: 2
    //     }
    // })
    // console.log(createProfile);

    // retrieve all users
    // const users = await prisma.user.findMany({
    //     // include: {
    //     //     posts: true,
    //     //     profile: true
    //     // }
    //     select: {
    //         id: true,
    //         name: true,
    //         email: true,
    //         posts: true,
    //         profile: true
    //     }
    // })
    // // console.log(users);
    // console.dir(users, { depth: Infinity });

    // update a user data (profile)
    // const updateUserProfile = await prisma.profile.update({
    //     where: {
    //         userId: 1
    //     },
    //     data: {
    //         bio: "Updated Bio and profile",
    //         dateOfBirth: "2025-12-26T10:02:38Z"
    //     },
    //     select: {
    //         id: true,
    //         bio: true,
    //         user: {
    //             select: {
    //                 name: true,
    //                 email: true
    //             }
    //         }
    //     }
    // })

    // console.log(updateUserProfile);

    // ------------ delete ------------

    // I want to delete user whose id is 5, but there are other table's data depended on this (post and profile)

    // so lets's see the user id: 5's data that are from other two tables (other ids have linked data two other two tables so we will try to delete the user 5)

    // const getUserDataById = await prisma.user.findUnique({
    //     where: {
    //         id: 5
    //     },
    //     include: {
    //         posts: true,
    //         profile: true
    //     }
    // })
    // console.log(getUserDataById);


    // delete user 5's data
    // const deleteUserById = await prisma.user.delete({
    //     where: {
    //         id: 5
    //     }
    // })
    // console.log(deleteUserById);

    // upsert (either update if exist or insert)
    const upsertUser = await prisma.user.upsert({
        where: {
            email: "sadiq@getMaxListeners.com"
        },
        update: {
            name: "sadiq 2"
        },
        create: {
            name: "sadiq 3",
            email: "sadiq@getMaxListeners.com"
        }
    })
    console.log(upsertUser);
}

run();