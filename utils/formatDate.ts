  export const formatDisplayDate = (dateStr?: string): string => {
    if (!dateStr) return 'N/A' 

    const [y, m, d] = dateStr.split('-')
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    
    const monthName = m && parseInt(m) >= 1 && parseInt(m) <= 12 ? months[parseInt(m) - 1] : '???'
    
    return `${d} ${monthName} ${y}`
  }