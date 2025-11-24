'use client'

import { useState, useEffect } from 'react'
import { ethers } from 'ethers'

// ===== 정보 수정 =====
const STUDENT_ID = '92113798'
const STUDENT_NAME = '이현'
const OWNER_ADDRESS = '0x9a473cb6931e208c881d61829000bd0f8437fd5c'
const CONTRACT_ADDRESS = '0xecD47d9F9121E7F235Ea5169189597Ab3790bdAd' 

const ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function balanceOf(address) view returns (uint256)',
  'function totalSupply() view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function burn(uint256 amount)',
  'event Transfer(address indexed from, address indexed to, uint256 value)',
]

export default function Home() {
  const [account, setAccount] = useState('')
  const [balance, setBalance] = useState('0')
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')

  const connectWallet = async () => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      const provider = new ethers.BrowserProvider((window as any).ethereum)
      const accounts = await provider.send('eth_requestAccounts', [])
      setAccount(accounts[0])
      loadBalance(accounts[0])
    } else {
      alert('MetaMask가 설치되어 있지 않습니다.')
    }
  }

  const loadBalance = async (addr: string) => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      const provider = new ethers.BrowserProvider((window as any).ethereum)
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider)
      const bal = await contract.balanceOf(addr)
      setBalance(ethers.formatEther(bal))
    }
  }

  const transfer = async () => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      const provider = new ethers.BrowserProvider((window as any).ethereum)
      const signer = await provider.getSigner()
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer)
      try {
        const tx = await contract.transfer(to, ethers.parseEther(amount))
        await tx.wait()
        alert('전송 성공!')
        loadBalance(account)
      } catch (error) {
        console.error(error)
        alert('전송 실패')
      }
    }
  }

  const burn = async () => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      const provider = new ethers.BrowserProvider((window as any).ethereum)
      const signer = await provider.getSigner()
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer)
      try {
        const tx = await contract.burn(ethers.parseEther(amount))
        await tx.wait()
        alert('소각 성공!')
        loadBalance(account)
      } catch (error) {
        console.error(error)
        alert('소각 실패')
      }
    }
  }

  return (
    // 배경: 반반 없이 전체가 통일된 짙은 네이비/그레이 톤
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0f172a] text-slate-200 p-4">
      
      {/* 전체를 감싸는 하나의 중앙 카드 (폭 제한 max-w-md) */}
      <div className="w-full max-w-md space-y-6">
        
        {/* 헤더 영역 */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-white">중부대학교 정보보호학과</h1>
          <div className="inline-block px-4 py-1 rounded-full bg-slate-800 border border-slate-700 text-sm text-slate-400">
            {STUDENT_ID} {STUDENT_NAME}
          </div>
        </div>

        {/* 메인 컨텐츠 박스 */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 shadow-xl">
          
          {/* 1. 컨트랙트 정보 (일자형 배치) */}
          <div className="mb-6 pb-6 border-b border-slate-700">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Contract Address</h3>
            <p className="text-xs font-mono break-all bg-slate-900/50 p-3 rounded-lg text-slate-400 border border-slate-800">
              {CONTRACT_ADDRESS}
            </p>
          </div>

          {/* 2. 내 지갑 정보 & 연결 버튼 */}
          <div className="mb-6">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">My Wallet</h3>
            {!account ? (
              <button
                onClick={connectWallet}
                className="w-full bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg active:scale-95"
              >
                Connect MetaMask
              </button>
            ) : (
              <div className="bg-slate-700/30 rounded-xl p-4 border border-slate-600">
                 <p className="text-xs text-slate-400 mb-1">Address</p>
                 <p className="text-sm font-mono truncate text-white mb-3">{account}</p>
                 <p className="text-xs text-slate-400 mb-1">Balance</p>
                 <p className="text-3xl font-bold text-teal-400">{parseFloat(balance).toFixed(4)} <span className="text-sm text-teal-600">DTK</span></p>
              </div>
            )}
          </div>

          {/* 3. 전송/소각 기능 (로그인 시에만 표시) */}
          {account && (
            <div className="animate-fade-in-up">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Recipient Address</label>
                  <input
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="0x..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Amount</label>
                  <input
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.0"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={transfer}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-colors shadow-lg"
                  >
                    Send
                  </button>
                  <button
                    onClick={burn}
                    className="bg-rose-600 hover:bg-rose-500 text-white font-bold py-3 rounded-xl transition-colors shadow-lg"
                  >
                    Burn
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}