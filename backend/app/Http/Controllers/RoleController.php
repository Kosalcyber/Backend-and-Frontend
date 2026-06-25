<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Roles;

class RoleController extends Controller
{
    public function index(Request $req)
    {
        $role = Roles::query();
        if($req->has('search') && $req->input('search') !== null){
            $role->where('name', 'like', '%'.$req->input('search').'%');
            //  $role->where('name', '=', $req->input('search'));
        }
        if ($req->filled('status')) {
        $role->where('Status', $req->status);
      }
        $list = $role->get();
        return response()->json([
            // "list" => Roles::all(),
            "list" => $list,
            // "query" => $req->input('search')
        ]);
    }

    public function store(Request $request)
    {
        $validate = $request->validate([
            "name" => "required|string",
            "code" => "required|string",
            "Status" => "required|boolean",
            "description" => "required|string",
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