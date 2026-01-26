import { gql } from "@apollo/client";

export const GETLOGS = gql`
  query GETLOGS($skip: Int, $take: Int, $startDate: DateTime, $endDate: DateTime) {
    logs(skip: $skip, take: $take, startDate: $startDate, endDate: $endDate) {
      admin {
        name
      }
      action
      user {
        imageUrl
        name
        roles {
          name
        }
      }
      createdAt
    }
    logsCount(startDate: $startDate, endDate: $endDate)
  }
`;

export const CREATELOG = gql`
mutation CreateLog($data: CreateLogInput!) {
  createLog(data: $data) {
    logId
  }
}
`