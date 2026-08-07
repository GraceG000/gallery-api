import InputError from '@/Components/InputError'
import InputLabel from '@/Components/InputLabel'
import PrimaryButton from '@/Components/PrimaryButton'
import TextInput from '@/Components/TextInput'
import GuestLayout from '@/Layouts/GuestLayout'
import { Head, Link, useForm } from '@inertiajs/react'

export default function Register () {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: ''
    })

    const submit = e => {
        e.preventDefault()

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation')
        })
    }

    return (
        <GuestLayout>
            <Head title='Register' />

            <form onSubmit={submit}>
                <div className='px-4 py-1 grid grid-rows-[200px_minmax(200px,1fr)_100px] gap-1'>
                    <div className='first-section'>
                        <div className='mb-2'>
                            <h1 className='text-3xl text-black text-center p-0 m-0'>
                                Create Account
                            </h1>
                        </div>
                    </div>
                    <div className='second-section'>
                        <div>
                            <InputLabel
                                htmlFor='name'
                                value='Name'
                                className='mb-2'
                            />

                            <TextInput
                                id='name'
                                name='name'
                                value={data.name}
                                className='mt-1 mb-1 py-2 px-4 block w-full'
                                autoComplete='name'
                                isFocused={true}
                                onChange={e => setData('name', e.target.value)}
                                required
                            />

                            <InputError
                                message={errors.name}
                                className='mt-2'
                            />
                        </div>
                        <div className='mt-4'>
                            <InputLabel
                                htmlFor='email'
                                value='Email'
                                className='mb-2'
                            />

                            <TextInput
                                id='email'
                                type='email'
                                name='email'
                                value={data.email}
                                className='mt-1 mb-1 py-2 px-4 block w-full'
                                autoComplete='username'
                                onChange={e => setData('email', e.target.value)}
                                required
                            />

                            <InputError
                                message={errors.email}
                                className='mt-2'
                            />
                        </div>

                        <div className='mt-4'>
                            <InputLabel
                                htmlFor='password'
                                value='Password'
                                className='mb-2'
                            />

                            <TextInput
                                id='password'
                                type='password'
                                name='password'
                                value={data.password}
                                className='mt-1 mb-1 py-2 px-4 block w-full'
                                autoComplete='new-password'
                                onChange={e =>
                                    setData('password', e.target.value)
                                }
                                required
                            />

                            <InputError
                                message={errors.password}
                                className='mt-2'
                            />
                        </div>

                        <div className='mt-4'>
                            <InputLabel
                                htmlFor='password_confirmation'
                                value='Confirm Password'
                                className='mb-2'
                            />

                            <TextInput
                                id='password_confirmation'
                                type='password'
                                name='password_confirmation'
                                value={data.password_confirmation}
                                className='mt-1 mb-1 py-2 px-4 block w-full'
                                autoComplete='new-password'
                                onChange={e =>
                                    setData(
                                        'password_confirmation',
                                        e.target.value
                                    )
                                }
                                required
                            />

                            <InputError
                                message={errors.password_confirmation}
                                className='mt-2'
                            />
                        </div>
                    </div>

                    <div className='third-section'>
                        <div className='mt-4 flex items-center justify-between'>
                            <div>
                                <Link
                                    href={route('login')}
                                    className='rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
                                >
                                    Already registered?
                                </Link>
                            </div>
                            <div>
                                <PrimaryButton
                                    className='ms-4'
                                    disabled={processing}
                                >
                                    Register
                                </PrimaryButton>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </GuestLayout>
    )
}
