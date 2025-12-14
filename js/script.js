const connToken = "90934860|-31949264116940693|90958015"
const dbName = "SCHOOL-DB"
const relName = "STUDENT-TABLE"
const dbUrl = "http://api.login2explore.com:5577/"
const imlUrl = "api/iml"
const irlUrl = "api/irl"

function checkRollNumber() {
    var studRollNo = $("#inputRollNumber").val()
    if (studRollNo === "") {
        alert("Roll Number is required");
        $("#inputRollNumber").focus();
        return "";
    }

    var jsonObjStr = {
        studRollNo: studRollNo
    }

    const request = createGET_BY_KEYRequest(connToken, dbName, relName, JSON.stringify(jsonObjStr));
    jQuery.ajaxSetup({ async: false })
    const result = executeCommandAtGivenBaseUrl(request, dbUrl, irlUrl)
    jQuery.ajaxSetup({ async: true })

    $("#reset").prop('disabled', false)

    $("#inputName").prop('disabled', false)
    $("#inputClass").prop('disabled', false)
    $("#inputBirthdate").prop('disabled', false)
    $("#inputAddress").prop('disabled', false)
    $("#inputEnrollmentDate").prop('disabled', false)

    if (result.status == 200) {
        var data = JSON.parse(result.data).record

        // Save the record id/number into localStorage
        var record_no = JSON.parse(result.data).rec_no
        localStorage.setItem("record_number", record_no)

        $("#inputName").val(data.studName)
        $("#inputClass").val(data.studClass)
        $("#inputBirthdate").val(data.studBirthDate)
        $("#inputAddress").val(data.studAddress)
        $("#inputEnrollmentDate").val(data.studEnrollDate)

        $("#change").prop('disabled', false)
        $("#inputRollNumber").prop('disabled', true)
    }
    else {
        $("#inputName").focus()
        $("#submit").prop('disabled', false)
        return ""
    }
}

function validateAndGetFormData() {
    var studRollNo = $("#inputRollNumber").val();
    if (studRollNo === "") {
        alert("Student Roll Number Required");
        $("#inputRollNumber").focus();
        return "";
    }

    var studName = $("#inputName").val();
    if (studName === "") {
        alert("Student Name Required");
        $("#inputName").focus();
        return "";
    }

    var studClass = $("#inputClass").val();
    if (studClass === "") {
        alert("Student Class Required");
        $("#inputClass").focus();
        return "";
    }

    var studBirthDate = $("#inputBirthdate").val();
    if (studBirthDate === "") {
        alert("Student Birth Date Required");
        $("#inputBirthdate").focus();
        return "";
    }

    var studAddress = $("#inputAddress").val();
    if (studAddress === "") {
        alert("Student Address Required");
        $("#inputAddress").focus();
        return "";
    }

    var studEnrollDate = $("#inputEnrollmentDate").val();
    if (studEnrollDate === "") {
        alert("Enrollment Date Required");
        $("#inputEnrollmentDate").focus();
        return "";
    }

    var jsonStrObj = {
        studRollNo: studRollNo,
        studName: studName,
        studClass: studClass,
        studBirthDate: studBirthDate,
        studAddress: studAddress,
        studEnrollDate: studEnrollDate,
    };

    return JSON.stringify(jsonStrObj);
}

function executeCommand(reqString, apiEndPointUrl) {
    var url = dbUrl + apiEndPointUrl;
    var jsonObj;
    $.post(url, reqString, function (result) {
        jsonObj = JSON.parse(result);
    }).fail(function (result) {
        var dataJsonObj = result.responseText;
        jsonObj = JSON.parse(dataJsonObj);
    });
    return jsonObj;
}

async function onSubmit() {
    var jsonStr = validateAndGetFormData();

    if (jsonStr === "") {
        return
    }

    const request = createPUTRequest(connToken, jsonStr, dbName, relName)

    console.log(request)

    jQuery.ajaxSetup({ async: false });

    const result = executeCommand(request, imlUrl);

    jQuery.ajaxSetup({ async: true });

    onReset()
}

function onChange(){
    var jsonStr = validateAndGetFormData();

    if (jsonStr === "") {
        return
    }

    const request = createUPDATERecordRequest(connToken, jsonStr, dbName, relName, localStorage.getItem("record_number"))

    console.log(request)

    jQuery.ajaxSetup({ async: false });

    const result = executeCommand(request, imlUrl);

    jQuery.ajaxSetup({ async: true });

    onReset()
}

function onReset() {
    $("#inputRollNumber").val("")
    $("#inputName").val("")
    $("#inputClass").val("")
    $("#inputBirthdate").val("")
    $("#inputAddress").val("")
    $("#inputEnrollmentDate").val("")

    $("#inputRollNumber").focus()

    $("#inputRollNumber").prop('disabled', false)
    $("#inputName").prop('disabled', true)
    $("#inputClass").prop('disabled', true)
    $("#inputBirthdate").prop('disabled', true)
    $("#inputAddress").prop('disabled', true)
    $("#inputEnrollmentDate").prop('disabled', true)
    $("#submit").prop('disabled', true)
    $("#change").prop('disabled', true)
    $("#reset").prop('disabled', true)
}

onReset()