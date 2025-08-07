import { createContext, useState } from "react";

export const GlobalContext = createContext();

const GlobalContextProvider = ({ children }) => {
	const [isOpen, setIsOpen] = useState(true);
	const [id, setId] = useState(true);
	const [context, setcontext] = useState(false);
	const [relationid, setRelationid] = useState(true);

	return (
		<GlobalContext.Provider
			value={{
				isOpen,
				setIsOpen,
				id,
				setId,
				relationid,
				setRelationid,
				context,
				setcontext,
			}}>
			{children}
		</GlobalContext.Provider>
	);
};

export default GlobalContextProvider;
