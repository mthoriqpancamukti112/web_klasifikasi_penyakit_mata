import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import Modal from "@/Components/Modal";
import TextInput from "@/Components/TextInput";
import { useForm } from "@inertiajs/react";
import { FormEventHandler, useRef, useState } from "react";
import { IconTrash, IconX } from "@tabler/icons-react";

export default function DeleteUserForm({
    className = "",
}: {
    className?: string;
}) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef<HTMLInputElement>(null);

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: "",
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser: FormEventHandler = (e) => {
        e.preventDefault();

        destroy(route("profile.destroy"), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current?.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);
        clearErrors();
        reset();
    };

    return (
        <section className={className}>
            <button
                onClick={confirmUserDeletion}
                className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white transition-all bg-red-600 rounded-xl hover:bg-red-700 shadow-md shadow-red-200 dark:shadow-none hover:-translate-y-0.5"
            >
                <IconTrash size={18} />
                Hapus Akun Secara Permanen
            </button>

            <Modal show={confirmingUserDeletion} onClose={closeModal}>
                <form
                    onSubmit={deleteUser}
                    className="p-6 bg-white dark:bg-slate-900"
                >
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                        Apakah Anda yakin ingin menghapus akun ini?
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        Setelah akun Anda dihapus, semua sumber daya dan data
                        akan dihapus secara permanen. Silakan masukkan kata
                        sandi Anda untuk mengonfirmasi tindakan ini.
                    </p>

                    <div className="mt-6">
                        <InputLabel
                            htmlFor="password"
                            value="Password"
                            className="sr-only"
                        />

                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                            className="block w-full mt-1 transition-colors bg-slate-50 dark:bg-slate-800 dark:text-white border-slate-200 dark:border-slate-700 rounded-xl focus:border-red-500 focus:ring-red-500"
                            isFocused
                            placeholder="Masukkan kata sandi Anda..."
                        />

                        <InputError
                            message={errors.password}
                            className="mt-2"
                        />
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            type="button"
                            onClick={closeModal}
                            className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold transition-all border text-slate-700 bg-white border-slate-300 rounded-xl hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 dark:hover:bg-slate-700"
                        >
                            <IconX size={18} />
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white transition-all bg-red-600 rounded-xl hover:bg-red-700 disabled:opacity-50"
                        >
                            <IconTrash size={18} />
                            Ya, Hapus Akun
                        </button>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
