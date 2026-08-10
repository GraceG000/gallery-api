import GalleryItemCard from '@/Components/GalleryItemCard'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head } from '@inertiajs/react'

export default function Dashboard ({ galleryItems }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className='text-xl font-semibold leading-tight text-gray-800'>
                    Dashboard
                </h2>
            }
        >
            <Head title='Dashboard' />

            <div className='py-12'>
                <div className='mx-auto max-w-7xl sm:px-6 lg:px-8'>
                    {/* <div className='overflow-hidden bg-white shadow-sm sm:rounded-lg'> */}
                        {/* <div className="p-6 text-gray-900">
                            You're logged in!
                        </div> */}
                        {galleryItems.length > 0 ? (
                            galleryItems.map(galleryItem => (
                                <div
                                    key={galleryItem.id}
                                    className='p-6 text-gray-900'
                                >
                                    <GalleryItemCard
                                        galleryItem={galleryItem}
                                    />
                                </div>
                            ))
                        ) : (
                            <div>
                                <div className='px-4 py-2 flex items-center justify-center'>
                                    <div className='hover:cursor-pointer add-outline outline-dashed rounded-2xl px-7 py-7 flex flex-col items-center justify-content w-[20%]'>
                                       <div>
                                        <span class='material-symbols-outlined'>
                                            add_circle
                                        </span>
                                        </div>
                                        <div>
                                        <p className='text-center'>Upload Image</p>
                                        </div>
                                        
                                    </div>
                                </div>
                                <div className='px-4 py-2 flex items-center justify-center'>
                                    <p className='px-4 py-2 text-center text-gray-600'>
                                        No images uploaded yet.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            {/* </div> */}
        </AuthenticatedLayout>
    )
}
