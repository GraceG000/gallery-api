<?php

namespace App\Http\Controllers;

use App\Models\GalleryItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class GalleryItemController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    //GET /api/gallery - return all items...
    public function index()
    {
        $galleryItems = GalleryItem::all();
        return Inertia::render('Dashboard',[
            'galleryItems' => $galleryItems
        ]);
    }  

    /**
     * Store a newly created resource in storage.
     */
    // POST /api/gallery -create a new item (with image upload)...
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'category' => 'required|string|max:255',
            'image_path' => 'required|image|max:5120', //max 5MB
        ]);

        //store the uploaded file in storage/app/public/images...
        $path = $request->file('image')->store('images', 'public');

        $item = GalleryItem::create([
            'title' => $request->title,
            'description' => $request->description,
            'category' => $request->category,
            'image_path' => $path
        ]);

        return response()->json($item, 201);
    }

    /**
     * Display the specified resource.
     */
    //GET /api/gallery/{id} -return a single item...
    public function show(GalleryItem $galleryItem)
    {
        return $galleryItem;
    }

    /**
     * Update the specified resource in storage.
     */
    //PUT /api/gallery/{id} - update title/description (image optional)...
    public function update(Request $request, GalleryItem $galleryItem)
    {
        $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'sometimes|nullable|string',
            'category' => 'sometimes|string|max:255',
            'image_path' => 'sometimes|image|max:5120', //max 5MB
        ]);

        $data = $request->only(['title','description','category']);
        
        
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
