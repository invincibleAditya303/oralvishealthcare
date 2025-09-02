import { Component } from 'react'

import axios from 'axios'

import {Redirect} from 'react-router-dom'

import Cookies from 'js-cookie'

import {LoginBgContainer, LoginContainer, LoginImageContainer, LoginImage, LoginFormContainer, LoginHeading, InputContainer, LabelHeading, InputText, LoginButton, ErrorMsg} from './styledComponents'

class Login extends Component {
    state = {email: '', password: '', showSubmitError: false, errMsg: ''}

    onSubmitSuccess = jwtToken => {
        const {history} = this.props
        Cookies.set('userDetails', jwtToken, {expires: 30})
        history.replace('/')
    }

    onSubmitFailure = errMsg => {
        this.setState({showSubmitError: true, errMsg})
    }

    onSubmitEvent = async event => {
        event.preventDefault()
        const {email, password} = this.state
        const userDetails = {email, password}
        const apiUrl = 'http://localhost:5000'
        const loginUrl=`${apiUrl}/login`
        const options = {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            withCredentials: true
        }

            const response = await axios.post(loginUrl, userDetails, options)
            console.log(response)

            this.onSubmitSuccess(response.data)
        
    }

    onChangePassword = event => {
        this.setState({password: event.target.value})
    }
    
    onChangeEmail = event => {this.setState({email: event.target.value})}

    render() {
        const {email, password, showSubmitError, errMsg} = this.state
        const jwtToken = Cookies.get('userDetails')

        if (jwtToken !== undefined) {
            <Redirect to='/' />
        }

        return (
            <LoginBgContainer>
                <LoginContainer>
                    <LoginImageContainer>
                        <LoginImage src='https://assets.ccbp.in/frontend/react-js/meetup/website-register-img.png' alt='website login' />
                    </LoginImageContainer>
                    <LoginFormContainer onSubmit={this.onSubmitEvent}>
                        <LoginHeading>Category Managment</LoginHeading>
                        <InputContainer>
                            <LabelHeading>EMAIL</LabelHeading>
                            <InputText type='text' placeholder='Enter Email' value={email} onChange={this.onChangeEmail} />
                        </InputContainer>
                        <InputContainer>
                            <LabelHeading>PASSWORD</LabelHeading>
                            <InputText type='password' placeholder='Enter Password' value={password} onChange={this.onChangePassword} />
                        </InputContainer>
                            <LoginButton type='submit'>Login</LoginButton>
                        {showSubmitError && <ErrorMsg>{errMsg}</ErrorMsg>}
                    </LoginFormContainer>
                </LoginContainer>
            </LoginBgContainer>
        )
    }
}

export default Login