import { dbConnection } from "@/app/_lib/dbconnection";
import { todoModel } from "@/app/_lib/models/todo";
import { validationSchema } from "./schema";

dbConnection();

export async function GET() {
  // get all todos
  try {
    const todos = await todoModel.find();
    return new Response(JSON.stringify({ data: todos }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ message: "Error getting todos!" }));
  }
}

export async function POST(request) {
  const todo = await request.json();
  try {
    const validation = validationSchema.safeParse(todo);
    if(!validation.success){
        return new Response(JSON.stringify({ message: "Invalid Data" }),{status:422});
    }
    const newtodo =await todoModel.create(todo);
    return new Response(JSON.stringify({ data: newtodo }), { status: 201 });
  } catch (error) {
    return new Response(JSON.stringify({ message: "Error creating Todo" }));
  }
}
