import { Head, Link } from '@inertiajs/react'
import Login from './Auth/Login'

export default function Welcome ({ auth, laravelVersion, phpVersion }) {
    const handleImageError = () => {
        document
            .getElementById('screenshot-container')
            ?.classList.add('!hidden')
        document.getElementById('docs-card')?.classList.add('!row-span-1')
        document.getElementById('docs-card-content')?.classList.add('!flex-row')
        document.getElementById('background')?.classList.add('!hidden')
    }

    return (
        <>
            <Head title='Welcome' />

            <div className='grid lg:grid-cols-2'>
                <div
                    style={{
                        backgroundImage: "url('/images/welcome.jpg')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                    className='relative hidden h-screen lg:block'
                ></div>
                <div>
                    <Login />
                </div>
            </div>
        </>
    )
}
