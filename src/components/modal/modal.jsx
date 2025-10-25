import React from "react";
import { FiX } from "react-icons/fi";

export default function Modal({
    title,
    position = "middle-center",
    isOpen,
    onClose,
    children,
    showFooter = true,
    onSave = () => { },
    saveLabel = "Save changes",
    closeLabel = "Close",
    isBtnLoading = false
}) {
    if (!isOpen) return null;

    const positionClasses = {
        "middle-start": "items-center justify-start",
        "middle-center": "items-center justify-center",
        "middle-end": "items-center justify-end",
    };

    return (
        <div
            className="fixed inset-0 bg-black/50 flex z-50 transition-opacity duration-300 animate-fadeIn"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div
                className={`flex w-full h-full ${positionClasses[position]} p-4`}
                onClick={e => e.stopPropagation()}
            >
                <div className="bg-white rounded-2xl w-full max-w-md animate-fadeInUp relative">

                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 p-2 rounded-full hover:bg-gray-100 transition z-10"
                        aria-label="Close"
                    >
                        <FiX fontSize="medium" className="text-gray-500" />
                    </button>

                    <div className="flex items-center border-b px-6 py-4">
                        <h6 className="text-md font-semibold text-gray-800">{title}</h6>
                    </div>

                    <div className="p-6 overflow-y-auto max-h-[60vh]">{children}</div>

                    {showFooter && (
                        <div className="flex justify-end gap-2 border-t px-6 py-4 bg-gray-50 rounded-b-2xl">
                            <button
                                onClick={onClose}
                                className="px-4 py-2 rounded-md! border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
                            >
                                {closeLabel}
                            </button>
                            {onSave && (
                                <button
                                    onClick={onSave}
                                    className="px-4 py-2 rounded-md! bg-teal-600 text-white hover:bg-teal-700 transition"
                                >
                                    {isBtnLoading ? (
                                        <div className="flex items-center">
                                          <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>
                                        </div>
                                    ) : (
                                        saveLabel
                                    )}
                                </button>

                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}