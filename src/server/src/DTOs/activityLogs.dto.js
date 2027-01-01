class ActivityLogDto {
    constructor(row) {
      this.id = Number(row.id)
      this.status = row.status
      this.message = row.message
      this.createdAt = row.created_at
    }
  
    static fromRow(row) {
      if (!row) return null
      return new ActivityLogDto(row)
    }
  
    static fromRows(rows = []) {
      return rows.map((row) => new ActivityLogDto(row))
    }
  }
  
  module.exports = { ActivityLogDto }
  