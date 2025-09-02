import { Component } from "react"

import axios from "axios"

import Cookies from 'js-cookie'

import { ScanTableCell, ScanTableContainer, ScanTableHeader } from "./styledComponents"

class ScanTable extends Component {
    state = {scanList: []}

    componentDidMount() {
        this.getScanList()
    }

    getScanList = async () => {
        const jwtToken = Cookies.get('userDetails')
        const apiUrl = 'http://localhost:5000'
        const scanUrl=`${apiUrl}/scans`
        const options = {
            headers: {
                Authorization: `Bearer ${jwtToken}`
            },
        }

        const response = await axios.get(scanUrl, options)
        console.log(response)

        const scanData = response.data
        const updatedScanData = scanData.map(eachScan => ({
            id: eachScan.id,
            patientName: eachScan.patient_name,
            patientId: eachScan.patient_id,
            sacnType: eachScan.sacn_type,
            imageUrl: eachScan.image_url,
            uploadDate: eachScan.upload_date
        }))

        this.setState({scanList: updatedScanData})
    }

    render() {
        const {scanList} = this.state

        return (
            <ScanTableContainer>
                <ScanTableHeader key="post id">Patient Name</ScanTableHeader>
                <ScanTableHeader key="name">Scan Type</ScanTableHeader>
                <ScanTableHeader key="email">Region</ScanTableHeader>
                <ScanTableHeader key="comment">Scan Link</ScanTableHeader>
                <ScanTableHeader key="">PDF</ScanTableHeader>
                {scanList.map(eachScan => 
                    <>
                        <ScanTableCell key={eachScan.patientName}>{eachScan.patientName}</ScanTableCell>
                        <ScanTableCell key={eachScan.sacnType}>{eachScan.scanType}</ScanTableCell>
                        <ScanTableCell key={eachScan.region}>{eachScan.region}</ScanTableCell>
                        <ScanTableCell key={eachScan.imageUrl}>{eachScan.imageUrl}</ScanTableCell>
                        <ScanTableCell>
                            <button>Download</button>
                        </ScanTableCell>
                    </>
                )}
            </ScanTableContainer>
        )
    }
}

export default ScanTable