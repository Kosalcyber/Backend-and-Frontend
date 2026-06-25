<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use  App\Models\Product; // always import the model to use it in the controller
class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $req)
    {
         $prod = Product::query();
        if($req->has('search') && $req->input('search') !== null){
            $prod->where('name', 'like', '%'.$req->input('search').'%');
            //  $prod->where('name', '=', $req->input('search'));
        }
        if ($req->filled('status')) {
        $prod->where('Status', $req->status);
      }
        $list = $prod->get();
        return response()->json([
            // "list" => Roles::all(),
            "list" => $list,
            // "query" => $req->input('search')
        ]);
        // return response()->json(["list" =>(Product::all())]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate([
            "name" => "required|string",
            "description" => "required|string",
            "price" => "required|numeric",
            "stock" => "required|integer",
            "status"=> "required|integer"
        ]);
        // $validate['status'] = 1;
        $data = Product::create($validate);
        return response()->json(["message" => "Product created successfully", "data" => $data], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return response()->json(["data" => Product::find($id)]);

    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validate = $request->validate([
            "name" => "required|string",
            "description" => "required|string",
            "price" => "required|numeric",
            "stock" => "required|integer",
            "status"=> "required|integer"

        ]);
        $data =Product::find($id);
        if(!$data){
            return response()->json(["update"=>"Product not found"],404);
        }
        else{
           $data->fill($validate);
           $data->save();
           return response()->json(["message" => "Product updated successfully", "data" => $data]);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $data = Product::find($id);
        if(!$data){
            return response()->json(["delete"=>"Product not found"],404);
        }
        else{
           $data->delete();
           return response()->json(["message" => "Product deleted successfully"]);
        }
    }
}
