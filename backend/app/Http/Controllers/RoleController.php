<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Roles;

class RoleController extends Controller
{
    public function index()
    {
        return response()->json([
            "list" => Roles::all()
        ]);
    }

    public function store(Request $request)
    {
        $validate = $request->validate([
            "name" => "required|string",
            "code" => "required|string",
            "Status" => "required|boolean",
            "description" => "nullable|string",
            "test" => "required|string"
        ]);

        $data = Roles::create($validate);

        return response()->json([
            "message" => "Role created successfully",
            "data" => $data
        ], 201);
    }

    public function show(string $id)
    {
        return response()->json([
            "data" => Roles::find($id)
        ]);
    }

    public function update(Request $request, string $id)
    {
        $validate = $request->validate([
            "name" => "required|string",
            "code" => "required|string",
            "Status" => "required|string",
            "description" => "nullable|string",
            "test" => "required|string"
        ]);

        $data = Roles::find($id);

        if (!$data) {
            return response()->json([
                "message" => "Role not found"
            ], 404);
        }

        $data->fill($validate);
        $data->save();

        return response()->json([
            "message" => "Role updated successfully",
            "data" => $data
        ]);
    }

    public function destroy(string $id)
    {
        $data = Roles::find($id);

        if (!$data) {
            return response()->json([
                "message" => "Role not found"
            ], 404);
        }

        $data->delete();

        return response()->json([
            "message" => "Role deleted successfully"
        ]);
    }
}