import { Injectable } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';

@Injectable()
export class MediatorService {
  constructor(private apollo: Apollo) { }

  sendQuery<T>(query: string, variables?: any) {
    return this.apollo.watchQuery<T>({
      query: gql`${query}`,
      variables
    }).valueChanges;
  }

  sendCommand<T>(mutation: string, variables?: any) {
    return this.apollo.mutate<T>({
      mutation: gql`${mutation}`,
      variables
    });
  }
}
