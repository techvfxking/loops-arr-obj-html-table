type TApiResponse = {
    message: string;
    status: boolean;
}

type TApiContentForRFI = TApiResponse & {
    content: Array<TRfiItem>;
}

type TRfiItem = {
    id: number;
    project_id: number;
    created_by_value: string;
    is_approved: boolean;
};

let rfiList: Array<TRfiItem> = [];

const loadRfiList = async () => {
    try {
        const response = await fetch('rfilist.json');
        if (!response.ok) throw new Error(`HTTP error ${response.status}`);
        const data = await response.json();
        const apiResponse: TApiContentForRFI = data as TApiContentForRFI;
        if (apiResponse.status === true) {
            rfiList = apiResponse.content;
        } else {
            alert(apiResponse.message);
        }
    } catch (err) {
        console.error('Failed to fetch rfilist.json', err);
        throw err;
    }
}

const main = async () => {
    await loadRfiList();
    const loader = document.getElementById("loaderId");
    const tableBody = document.getElementById("rfiListBody");
    let tableBodyValue: string = "";

    if (loader === null || loader === undefined || tableBody === null || tableBody === undefined) {
        alert("The page will auto reload some of the elements not loaded correctly");
        window.location.reload();
        return;
    }

    for (let i = 0; i < rfiList.length; i++) {
        const rfiItem: TRfiItem = rfiList[i];
        tableBodyValue += `
                        <tr>
                            <th scope="row">${rfiItem.id}</th>
                            <td>${rfiItem.project_id}</td>
                            <td>${rfiItem.created_by_value}</td>
                            <td>
                                <div class="form-check form-switch">
                                    <input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckCheckedDisabled" ${rfiItem.is_approved ? "checked" : ""} disabled>
                                    <label class="form-check-label" for="flexSwitchCheckCheckedDisabled">${rfiItem.is_approved ? "On" : "Off"}</label>
                                </div>
                            </td>
                        </tr>
        `
    }
    tableBody.innerHTML = tableBodyValue;
    loader.style.display = "none";
}

main().catch(() => { });