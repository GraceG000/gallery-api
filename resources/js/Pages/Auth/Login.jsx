import Checkbox from '@/Components/Checkbox'
import InputError from '@/Components/InputError'
import InputLabel from '@/Components/InputLabel'
import PrimaryButton from '@/Components/PrimaryButton'
import TextInput from '@/Components/TextInput'
import GuestLayout from '@/Layouts/GuestLayout'
import { Head, Link, useForm } from '@inertiajs/react'

export default function Login ({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false
    })

    const submit = e => {
        e.preventDefault()

        post(route('login'), {
            onFinish: () => reset('password')
        })
    }

    return (
        <GuestLayout>
            <Head title='Log in' />

            {status && (
                <div className='mb-4 text-sm font-medium text-green-600'>
                    {status}
                </div>
            )}

            <form onSubmit={submit}>
                <div className='px-4 py-1 grid grid-rows-3 gap-1'>
                    <div className='header-section'>
                        <div className='mb-2'>
                            <h1 className='text-3xl text-black text-center'>
                                Upload. Filter. Describe.
                            </h1>
                            <p className='text-center text-gray-600'>
                                Your digital photo album, organized and
                                accessible from anywhere.
                            </p>
                        </div>
                    </div>
                    <div className='main-section'>
                        <div>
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
                                isFocused={true}
                                onChange={e => setData('email', e.target.value)}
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
                                autoComplete='current-password'
                                onChange={e =>
                                    setData('password', e.target.value)
                                }
                            />

                            <InputError
                                message={errors.password}
                                className='mt-2'
                            />
                        </div>

                        <div className='mt-4 block'>
                            <label className='flex items-center'>
                                <Checkbox
                                    name='remember'
                                    checked={data.remember}
                                    onChange={e =>
                                        setData('remember', e.target.checked)
                                    }
                                />
                                <span className='ms-2 text-sm text-gray-600'>
                                    Remember me
                                </span>
                            </label>
                        </div>
                    </div>

                    <div className='bottom section'>
                        <div className='flex items-center justify-content mt-4'>
                            <div className='text-gray-500 text-[0.8rem]'>
                                No account?
                                <Link
                                    href={route('register')}
                                    className='px-2 text-gray-500 underline text-[0.8rem]'
                                >
                                    Register
                                </Link>
                            </div>
                            <div className='text-[0.8rem] mr-1'>|</div>
                            <div className='flex items-center justify-center'>
                                <div>
                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className='rounded-md text-[0.8rem] text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
                                    >
                                        Forgot your password?
                                    </Link>
                                )}
                                </div>
                                <div>
                                <PrimaryButton
                                    className='ms-4'
                                    disabled={processing}
                                >
                                    Log in
                                </PrimaryButton>
                                </div>
                            </div>
                        </div>
                    </div>
                    <footer className='text-center text-sm text-black'>
                        Grace Ghansah &copy;2026
                    </footer>
                </div>
            </form>
        </GuestLayout>
    )
}
