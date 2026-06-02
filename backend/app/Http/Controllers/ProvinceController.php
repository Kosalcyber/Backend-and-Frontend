<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Province;
class ProvinceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
       return response()->json(["list" => (Province::all())]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
       $validate = $request->validate([
        "name" => "required|string",
        "code" => "required|string",
        "description" => "nullable|string",
        "distand_from_city" => "required|numeric",
        "status" => "required|boolean"
    ]);
        $data = Province::create($validate);
        return response()->json(["message" => "Province created successfully", "data" => $data], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return response()->json(["data" => Province::find($id)]);
        
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validate = $request->validate([
        "name" => "required|string",
        "code" => "required|string",
        "description" => "nullable|string",
        "distand_from_city" => "required|numeric",
        "status" => "required|boolean"
    ]);
        $data = Province::find($id);
        if(!$data){
            return response()->json(["update"=> "Province not found"], 404);
        }
        else {
           $data->fill($validate);
           $data->save();
           return response()->json(["message" => "Province updated successfully", "data" => $data]);
           
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $data = Province::find($id);
        if (!$data) {
            return response()->json(["error" => ["delete" => "Province not found"]], 404);
        }
        else {
            $data->delete();
            return response()->json(["message" => "Province deleted successfully"]);
        }
    }
}
