"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
let rfiList = [];
const loadRfiList = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const response = yield fetch('rfilist.json');
        if (!response.ok)
            throw new Error(`HTTP error ${response.status}`);
        const data = yield response.json();
        const apiResponse = data;
        if (apiResponse.status === true) {
            rfiList = apiResponse.content;
        }
        else {
            alert(apiResponse.message);
        }
    }
    catch (err) {
        console.error('Failed to fetch rfilist.json', err);
        throw err;
    }
});
const main = () => __awaiter(void 0, void 0, void 0, function* () {
    yield loadRfiList();
    const loader = document.getElementById("loaderId");
    const tableBody = document.getElementById("rfiListBody");
    let tableBodyValue = "";
    if (loader === null || loader === undefined || tableBody === null || tableBody === undefined) {
        alert("The page will auto reload some of the elements not loaded correctly");
        window.location.reload();
        return;
    }
    for (let i = 0; i < rfiList.length; i++) {
        const rfiItem = rfiList[i];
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
        `;
    }
    tableBody.innerHTML = tableBodyValue;
    loader.style.display = "none";
});
main().catch(() => { });
