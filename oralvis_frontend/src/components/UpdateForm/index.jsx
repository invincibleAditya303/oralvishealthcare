import { Component } from "react";

import axios from "axios";

import {v4 as uuidv4} from "uuid"

import Cookies from 'js-cookie'

import { UploadContainer, UploadFormContainer, UploadInputContainer, UploadLabelHeading, UploadInputText, UploadSubmitButton, UploadSuccessMsg, UploadFailureMsg} from './styledComponents'

class UploadForm extends Component {
    state = {patientName: '', scanType: '', uploadImage: null, region: '', showSuccessMsg: false, successMsg: '', showErrMsg: '', errMsg: ''}

    onSubmitCategory = async event => {
        event.preventDefault()

        const today = new Date().toISOString().split('T')[0]

        const {patientName, scanType, uploadImage, region} = this.state
        const formData = new FormData()
        formData.append('patientName', patientName)
        formData.append('scanType', scanType)
        formData.append('uploadImage', uploadImage)
        formData.append('region', region)
        formData.append('patientId', uuidv4())
        formData.append('uploadDate', today)
        
        
        const jwtToken = Cookies.get('userDetails')
        const apiUrl = 'http://localhost:5000'
        const uploadImageUrl = `${apiUrl}/upload`
        const options = {
            headers: {
                Authorization: `Bearer ${jwtToken}`
            },
        }

        try {
        const response = await axios.post(uploadImageUrl, formData, options)
        console.log(response)

            const successMsg = response.data
            this.setState({patientName: '', scanType: '', uploadImage: '', showSuccessMsg: true, successMsg})
        } catch (error) {
            this.setState({showErrMsg: true, errMsg: error.response?.data})
        }    
    }

    onChooseImage = event => {
        this.setState({uploadImage: event.target.files[0]})
    }
    
    onChangeScanType = event => {
        this.setState({scanType: event.target.value})
    }
    
    onChangePatientName = event => {
        this.setState({patientName: event.target.value})
    }

    onChangeRegion = event => {
        this.setState({region: event.target.value})
    }

    render() {
        const {patientName, scanType, region, showSuccessMsg, successMsg, showErrMsg, errMsg} = this.state
        return (
            <UploadContainer>
                <UploadFormContainer onSubmit={this.onSubmitCategory}>
                    <UploadInputContainer>
                        <UploadLabelHeading htmlFor="patient-name">Patient Name</UploadLabelHeading>
                        <UploadInputText type='text' placeholder='Enter patient name' id="patient-name" value={patientName} onChange={this.onChangePatientName} />
                    </UploadInputContainer>
                    <UploadInputContainer>
                        <UploadLabelHeading htmlFor="scan-type">Scan Type</UploadLabelHeading>
                        <UploadInputText type='text' placeholder='Enter scan type' id="scan-type" value={scanType} onChange={this.onChangeScanType} />
                    </UploadInputContainer>
                    <UploadInputContainer>
                        <UploadLabelHeading htmlFor="region">Region</UploadLabelHeading>
                        <UploadInputText type='text' placeholder='Enter region' id="region" value={region} onChange={this.onChangeRegion} />
                    </UploadInputContainer>
                    <UploadInputContainer>
                        <UploadLabelHeading htmlFor="scan-image">Upload Scan</UploadLabelHeading>
                        <UploadInputText type='file' placeholder='Upload scan' id="scan-image" onChange={this.onChooseImage} required />
                    </UploadInputContainer>
                    <UploadSubmitButton type="submit">Submit</UploadSubmitButton>
                    {showSuccessMsg && <UploadSuccessMsg>{successMsg}</UploadSuccessMsg>}
                    {showErrMsg && <UploadFailureMsg>{errMsg}</UploadFailureMsg>}
                </UploadFormContainer>
            </UploadContainer>
        )
    }
}

export default UploadForm