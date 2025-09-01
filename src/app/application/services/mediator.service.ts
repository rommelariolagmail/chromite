import { Injectable } from '@angular/core';
import { Apollo, gql, QueryRef, MutationResult } from 'apollo-angular';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MediatorService {
  constructor(private apollo: Apollo) { }

  // Query (CQRS: Query)
  sendQuery<T>(query: string, variables?: Record<string, any>): Observable<T> {
    const ref: QueryRef<T> = this.apollo.watchQuery<T>({
      // @ts-expect-error Apollo types mismatch workaround
      query: gql`${query}`,   // ✅ query
      variables,
    });
    return ref.valueChanges as Observable<T>;
  }

  // Command (CQRS: Command = Mutation)
  sendCommand<T>(mutation: string, variables?: Record<string, any>): Observable<MutationResult<T>> {
    return this.apollo.mutate<T>({
      // @ts-expect-error Apollo types mismatch workaround
      mutation: gql`${mutation}`,   // ✅ mutation
      variables,
    });
  }
}
