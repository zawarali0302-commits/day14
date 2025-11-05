import type { ClientType } from '../types/ClientType.ts'


interface ProfileCardProps {
    clients: ClientType
}


const ProfileCard = ({ clients }: ProfileCardProps) => {
    return (
        <div>
            <div className="h-[400px] w-[300px] bg-white rounded-2xl shadow-md overflow-hidden">
                <img
                    src={clients.image}
                    alt={clients.name}
                    className="w-full h-56 object-cover"
                />

                <div className="p-5">
                    <p className="text-gray-500 text-xs font-semibold tracking-wider uppercase mb-1">
                        Role
                    </p>
                    <h2 className="text-gray-900 text-lg font-semibold mb-2">{clients.name}</h2>
                    <p className="text-gray-600 text-sm mb-4">{clients.description}</p>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                        <a
                            href={clients.profileUrl}
                            className="text-indigo-600 font-medium hover:underline flex items-center"
                        >View Profile
                        </a>

                        <div className="flex items-center flex-wrap ">
                            <span className="text-gray-400 mr-3 inline-flex items-center lg:ml-auto md:ml-0 ml-auto leading-none text-sm pr-3 py-1 border-r-2 border-gray-200">
                                <svg className="w-4 h-4 mr-1" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                    <circle cx="12" cy="12" r="3"></circle>
                                </svg>{clients.views}
                            </span>
                            <span className="text-gray-400 inline-flex items-center leading-none text-sm">
                                <svg className="w-4 h-4 mr-1" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                                    <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                                </svg>{clients.comments}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileCard;
